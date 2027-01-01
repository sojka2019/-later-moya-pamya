import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { SpeechRecognition } from '@capgo/capacitor-speech-recognition';
import { FirebaseAnalytics } from '@capacitor-firebase/analytics';
const STORAGE_KEY = 'later-prototype-v1';
const getAppLanguage = () => localStorage.getItem('app-language') || 'uk';
const ANALYTICS_CONSENT_KEY = 'analytics-consent-v1';
const IOS_NOTIFICATION_LIMIT = 64;
const isAndroid = () => Capacitor.getPlatform() === 'android';
const isIOS = () => Capacitor.getPlatform() === 'ios';

async function hasExactAlarmPermission() {
  if (!isAndroid()) return true;
  const exactPermission = await LocalNotifications.checkExactNotificationSetting();
  return exactPermission.exact_alarm === 'granted';
}

window.logAppAnalytics = async function(name, params = {}) {
  if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') {
    return;
  }

  try {
    await FirebaseAnalytics.logEvent({
      name,
      params
    });
  } catch (error) {
    console.error('Analytics error:', error);
  }
};

window.setAppAnalyticsLanguage = async function(language) {
  if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') {
    return;
  }

  try {
    await FirebaseAnalytics.setUserProperty({
      key: 'app_language',
      value: String(language || getAppLanguage())
    });
  } catch (error) {
    console.error('Analytics language error:', error);
  }
};

window.setAppAnalyticsScreen = async function(screenName) {
  if (localStorage.getItem(ANALYTICS_CONSENT_KEY) !== 'granted') {
    return;
  }

  try {
    await FirebaseAnalytics.setCurrentScreen({
      screenName,
      screenClassOverride: screenName
    });
    await window.logAppAnalytics('screen_view', {
      screen_name: screenName
    });
  } catch (error) {
    console.error('Analytics screen error:', error);
  }
};

async function applyAnalyticsConsent(consent) {
  const granted = consent === 'granted';

  await FirebaseAnalytics.setConsent({
    type: 'ANALYTICS_STORAGE',
    status: granted ? 'GRANTED' : 'DENIED'
  });

  await FirebaseAnalytics.setEnabled({
    enabled: granted
  });
}

async function initializeAnalyticsConsent() {
  let consent = localStorage.getItem(ANALYTICS_CONSENT_KEY);

  if (!consent) {
    const messages = {
      uk: 'Дозволити збір статистики використання застосунку? Ми рахуватимемо відкриття, створення нагадувань та використання голосу. Тексти нагадувань і аудіо не передаються. Відмова не впливає на роботу застосунку.',
      ru: 'Разрешить сбор статистики использования приложения? Мы будем считать открытия, создание напоминаний и использование голоса. Тексты напоминаний и аудио не передаются. Отказ не влияет на работу приложения.',
      de: 'Möchtest du Nutzungsstatistiken erlauben? Erfasst werden App-Öffnungen, erstellte Erinnerungen und die Sprachnutzung. Erinnerungstexte und Audio werden nicht übertragen. Eine Ablehnung hat keinen Einfluss auf die App.',
      fr: 'Autoriser la collecte de statistiques d’utilisation ? Nous compterons les ouvertures, les rappels créés et l’utilisation de la voix. Les textes et les fichiers audio ne sont pas transmis. Le refus ne limite pas l’application.',
      it: 'Consentire la raccolta di statistiche di utilizzo? Conteggiamo le aperture, i promemoria creati e l’uso della voce. I testi e gli audio non vengono trasmessi. Il rifiuto non limita l’app.',
      en: 'Allow usage statistics? We count app opens, reminders created and voice feature usage. Reminder text and audio are not transmitted. Declining does not affect the app.',
      pl: 'Zezwolić na zbieranie statystyk użytkowania? Zliczamy otwarcia aplikacji, utworzone przypomnienia i użycie głosu. Treść przypomnień i nagrania audio nie są przesyłane. Odmowa nie ogranicza działania aplikacji.',
      es: '¿Permitir estadísticas de uso? Contaremos las aperturas, los recordatorios creados y el uso de la voz. No se transmiten los textos ni el audio. Rechazar no afecta al funcionamiento de la aplicación.'
    };

    const accepted = window.confirm(
      messages[getAppLanguage()] || messages.uk
    );

    consent = accepted ? 'granted' : 'denied';

    localStorage.setItem(ANALYTICS_CONSENT_KEY, consent);
  }

  await applyAnalyticsConsent(consent);
}
if (Capacitor.isNativePlatform()) {
   initializeAnalyticsConsent().then(async () => {
    if (localStorage.getItem('analytics-consent-v1') === 'granted') {
      await window.setAppAnalyticsLanguage(getAppLanguage());
      await window.logAppAnalytics('app_open', {
        language: getAppLanguage()
      });
      await window.setAppAnalyticsScreen('home');
    }
  }).catch(error => {
    console.error('Analytics consent setup error:', error);
  });

  const startupVoiceStatus = document.getElementById('voiceStatus');
  if (startupVoiceStatus) {
    startupVoiceStatus.textContent = 'Мобільний модуль завантажено';
    setTimeout(() => { if (startupVoiceStatus.textContent === 'Мобільний модуль завантажено') startupVoiceStatus.textContent = ''; }, 4000);
  }
  const micBtn = document.getElementById('micBtn');
  const micTitle = document.getElementById('micTitle');
  const micHint = document.getElementById('micHint');
  const voiceStatus = document.getElementById('voiceStatus');
  const initialMicTexts = {
    uk: {
      title: 'Сказати нагадування',
      hint: 'Натисни й продиктуй справу та час'
    },
    ru: {
      title: 'Сказать напоминание',
      hint: 'Нажми и продиктуй дело и время'
    },
    en: {
      title: 'Speak a reminder',
      hint: 'Tap and dictate your task and time'
    },
    de: {
      title: 'Erinnerung sprechen',
      hint: 'Tippe und sprich deine Aufgabe und die Uhrzeit'
    },
    fr: {
      title: 'Dicter un rappel',
      hint: 'Appuie et dicte ta tâche et l’heure'
    },
    it: {
      title: 'Detta un promemoria',
      hint: 'Premi e detta l’attività e l’ora'
    },
    pl: {
      title: 'Powiedz przypomnienie',
      hint: 'Naciśnij i podyktuj zadanie oraz godzinę'
    },
    es: {
      title: 'Dictar un recordatorio',
      hint: 'Pulsa y dicta la tarea y la hora'
    }
  };

  const initialMicText =
    initialMicTexts[getAppLanguage()] || initialMicTexts.uk;

  if (micTitle) micTitle.textContent = initialMicText.title;
  if (micHint) micHint.textContent = initialMicText.hint;
  const micStage = document.querySelector('.mic-stage');

  function setMicListening(isListening) {
    if (!micStage) return;

    micStage.classList.toggle('listening', isListening);
    micStage.classList.toggle('voice-ready', !isListening);

    if (micBtn) {
      micBtn.classList.toggle('listening', isListening);
    }
  }
   if (micBtn) {
    micBtn.onclick = async () => {
      let lang = getAppLanguage();
      let micText = {
        title: micTitle?.textContent || '',
        idleHint: micHint?.textContent || ''
      };

      try {
        lang = getAppLanguage();

        const micTexts = {
          uk: {
            checking: 'Перевіряю доступ до мікрофона…',
            permission: 'Дозволь доступ до мікрофона в налаштуваннях телефону.',
            unavailable: 'На телефоні недоступне розпізнавання голосу.',
            listening: 'Слухаю тебе…',
            hint: 'Скажи справу і час',
            title: 'Сказати нагадування',
            idleHint: 'Натисни й продиктуй справу та час'
          },
          en: {
            checking: 'Checking microphone access…',
            permission: 'Allow microphone access in the phone settings.',
            unavailable: 'Voice recognition is unavailable on this phone.',
            listening: 'Listening…',
            hint: 'Say the task and time',
            title: 'Speak a reminder',
            idleHint: 'Tap and dictate your task and time'
          },
          ru: {
            checking: 'Проверяю доступ к микрофону…',
            permission: 'Разреши доступ к микрофону в настройках телефона.',
            unavailable: 'На телефоне недоступно распознавание речи.',
            listening: 'Слушаю тебя…',
            hint: 'Скажи дело и время',
            title: 'Сказать напоминание',
            idleHint: 'Нажми и продиктуй дело и время'
          },
          de: {
            checking: 'Mikrofonzugriff wird geprüft…',
            permission: 'Erlaube den Mikrofonzugriff in den Telefoneinstellungen.',
            unavailable: 'Spracherkennung ist auf diesem Telefon nicht verfügbar.',
            listening: 'Ich höre zu…',
            hint: 'Sage die Aufgabe und die Uhrzeit',
            title: 'Erinnerung sprechen',
            idleHint: 'Tippe und sprich deine Aufgabe und die Uhrzeit'
          },
          fr: {
            checking: 'Vérification de l’accès au microphone…',
            permission: 'Autorise l’accès au microphone dans les réglages du téléphone.',
            unavailable: 'La reconnaissance vocale est indisponible sur ce téléphone.',
            listening: 'Je t’écoute…',
            hint: 'Dis la tâche et l’heure',
            title: 'Dicter un rappel',
            idleHint: 'Appuie et dicte ta tâche et l’heure'
          },
          it: {
            checking: 'Verifica dell’accesso al microfono…',
            permission: 'Consenti l’accesso al microfono nelle impostazioni del telefono.',
            unavailable: 'Il riconoscimento vocale non è disponibile su questo telefono.',
            listening: 'Ti ascolto…',
            hint: 'Di’ l’attività e l’ora',
            title: 'Detta un promemoria',
            idleHint: 'Premi e detta l’attività e l’ora'
          },
          pl: {
            checking: 'Sprawdzanie dostępu do mikrofonu…',
            permission: 'Zezwól na dostęp do mikrofonu w ustawieniach telefonu.',
            unavailable: 'Rozpoznawanie mowy jest niedostępne na tym telefonie.',
            listening: 'Słucham…',
            hint: 'Powiedz zadanie i godzinę',
            title: 'Powiedz przypomnienie',
            idleHint: 'Naciśnij i podyktuj zadanie oraz godzinę'
          },
          es: {
            checking: 'Comprobando el acceso al micrófono…',
            permission: 'Permite el acceso al micrófono en los ajustes del teléfono.',
            unavailable: 'El reconocimiento de voz no está disponible en este teléfono.',
            listening: 'Te escucho…',
            hint: 'Di la tarea y la hora',
            title: 'Dictar un recordatorio',
            idleHint: 'Pulsa y dicta la tarea y la hora'
          }
        };

        micText = micTexts[lang] || micTexts.uk;

        if (voiceStatus) {
          voiceStatus.textContent = micText.checking;
        }

        const permission = await SpeechRecognition.requestPermissions();

        if (permission.speechRecognition !== 'granted') {
          if (voiceStatus) {
            voiceStatus.textContent = micText.permission;
          }
          return;
        }

        const availability = await SpeechRecognition.available();

        if (!availability.available) {
          if (voiceStatus) {
            voiceStatus.textContent = micText.unavailable;
          }
          return;
        }

        if (micTitle) micTitle.textContent = micText.listening;
        if (micHint) micHint.textContent = micText.hint;
        if (voiceStatus) voiceStatus.textContent = '';

        let result;

        setMicListening(true);

        result = await SpeechRecognition.start({
          language: ({
            uk: 'uk-UA',
            ru: 'ru-RU',
            de: 'de-DE',
            en: 'en-US',
            fr: 'fr-FR',
            it: 'it-IT',
            pl: 'pl-PL',
            es: 'es-ES'
          })[getAppLanguage()] || 'uk-UA',
          maxResults: 5,
          prompt: ({
            uk: 'Скажіть, що потрібно запам’ятати',
            ru: 'Скажите, что нужно запомнить',
            en: 'Say what you want to remember',
            de: 'Sage, woran du dich erinnern möchtest',
            fr: 'Dis ce que tu veux retenir',
            it: 'Di’ cosa vuoi ricordare',
            pl: 'Powiedz, co chcesz zapamiętać',
            es: 'Di lo que quieres recordar'
          })[lang] || 'Скажіть, що потрібно запам’ятати',
          popup: false,
          partialResults: false
        });
       
        console.log('ANDROID SPEECH RESULT:', JSON.stringify(result));

        window.logAppAnalytics('voice_used');

        const speechCandidates = Array.isArray(result?.matches)
          ? result.matches
          : [];

        console.log('ANDROID SPEECH CANDIDATES:', speechCandidates);

        const parsedCandidates = speechCandidates.map((candidate, index) => {
          const candidateText = String(candidate || '').trim();
          const parsed = window.parseVoiceReminder(candidateText);

          console.log(
            'ANDROID CANDIDATE PARSED:',
            JSON.stringify({
              index,
              candidate: candidateText,
              text: parsed.text,
              date: parsed.date,
              hasDate: parsed.hasDate,
              hasTime: parsed.hasTime
            })
          );

          return {
            index,
            candidate: candidateText,
            parsed,
            date: parsed.date || '',
            hasDate: parsed.hasDate,
            hasTime: parsed.hasTime
          };
        });

        const candidateResults = parsedCandidates.map(item =>
          item.hasDate && item.hasTime ? item.date : ''
        );

        const uniqueResults = [...new Set(candidateResults.filter(Boolean))];

        const russianPreferredCandidate =
          getAppLanguage() === 'ru'
            ? (
                parsedCandidates.find(item =>
                  item.hasDate &&
                  item.hasTime &&
                  /(?:половин\w*|четверт\w*|без\s+(?:пяти|десяти|пятнадцати|двадцати(?:\s+пяти)?)(?:\s+(?:минут(?:ы|у)?\s+)?(?:в\s+)?(?:\d{1,2}|[\p{L}]+))?|без\s+\d+\s+минут(?:ы|у)?\s+\d{1,2}|за\s+\d+\s+минут(?:ы|у)?\s+до)/iu.test(item.candidate)
                ) ||
                parsedCandidates.find(item =>
                  item.hasDate &&
                  item.hasTime
                )
              )
            : null;

       const spokenText = String(
         russianPreferredCandidate?.candidate ||
         parsedCandidates.find(item => item.hasDate && item.hasTime)?.candidate ||
         parsedCandidates.find(item => item.hasDate)?.candidate ||
         parsedCandidates[0]?.candidate ||
         ''
       ).trim();

        if (uniqueResults.length > 1) {
          console.warn(
            'ANDROID SPEECH: conflicting time alternatives',
            JSON.stringify(parsedCandidates.map(item => ({
              index: item.index,
              candidate: item.candidate,
              date: item.date
            })))
          );
        }
        
        if (!spokenText) {
          if (voiceStatus) {
            voiceStatus.textContent = ({
              uk: 'Не вдалося розпізнати слова. Спробуй ще раз або введи текст.',
              ru: 'Не удалось распознать слова. Попробуй ещё раз или введи текст.',
              en: 'Could not recognize speech. Try again or enter text.',
              de: 'Sprache konnte nicht erkannt werden. Versuche es erneut oder gib Text ein.',
              fr: 'Impossible de reconnaître les mots. Réessaie ou saisis du texte.',
              it: 'Impossibile riconoscere le parole. Riprova o inserisci il testo.',
              pl: 'Nie udało się rozpoznać słów. Spróbuj ponownie lub wpisz tekst.',
              es: 'No se pudieron reconocer las palabras. Inténtalo de nuevo o escribe el texto.'
            })[lang] || 'Не вдалося розпізнати слова. Спробуй ще раз або введи текст.';
          }
          return;
        }
        const parsed = window.parseVoiceReminder(spokenText);

          if (parsed.date && new Date(parsed.date).getTime() <= Date.now()) {
            if (parsed.hasExplicitDate) {
              const messages = {
                uk: 'Цей час уже минув. Скажи або вибери майбутній час.',
                ru: 'Это время уже прошло. Назови или выбери будущее время.',
                de: 'Diese Zeit ist bereits vorbei. Nenne oder wähle eine zukünftige Zeit.',
                en: 'This time has already passed. Say or choose a future time.',
                fr: 'Cette heure est déjà passée. Indique ou choisis une heure future.',
                it: 'Questo orario è già passato. Indica o scegli un orario futuro.',
                pl: 'Ten czas już minął. Podaj lub wybierz przyszły termin.',
                es: 'Esta hora ya ha pasado. Di o elige una hora futura.'
              };

              alert(messages[getAppLanguage()] || messages.uk);
              return;
            }

            const nextDate = new Date(parsed.date);
            nextDate.setDate(nextDate.getDate() + 1);

            parsed.date =
              nextDate.getFullYear() + '-' +
              String(nextDate.getMonth() + 1).padStart(2, '0') + '-' +
              String(nextDate.getDate()).padStart(2, '0') + 'T' +
              String(nextDate.getHours()).padStart(2, '0') + ':' +
              String(nextDate.getMinutes()).padStart(2, '0');
          }

          document.getElementById('noteText').value = parsed.text;
          document.getElementById('noteCategory').value = window.categoryFor(parsed.text);
          document.getElementById('noteDate').value = parsed.date || '';

          window.editingId = null;

          lang = getAppLanguage();

          const voiceTexts = {
            uk: {
              title: 'Перевір голосове нагадування',
              recognized: 'Розпізнано: ',
              date: ' · Дата: ',
              askDate: ' · Укажи дату й час, якщо вони потрібні.'
            },
            ru: {
              title: 'Проверь голосовое напоминание',
              recognized: 'Распознано: ',
              date: ' · Дата: ',
              askDate: ' · Укажи дату и время, если они нужны.'
            },
            en: {
              title: 'Review voice reminder',
              recognized: 'Recognized: ',
              date: ' · Date: ',
              askDate: ' · Set a date and time if needed.'
            },
            de: {
              title: 'Spracherinnerung überprüfen',
              recognized: 'Erkannt: ',
              date: ' · Datum: ',
              askDate: ' · Lege bei Bedarf Datum und Uhrzeit fest.'
            },
            fr: {
              title: 'Vérifier le rappel vocal',
              recognized: 'Reconnu : ',
              date: ' · Date : ',
              askDate: ' · Indique une date et une heure si nécessaire.'
            },
            it: {
              title: 'Controlla il promemoria vocale',
              recognized: 'Riconosciuto: ',
              date: ' · Data: ',
              askDate: ' · Imposta data e ora se necessario.'
            },
            pl: {
              title: 'Sprawdź przypomnienie głosowe',
              recognized: 'Rozpoznano: ',
              date: ' · Data: ',
              askDate: ' · Ustaw datę i godzinę, jeśli są potrzebne.'
            },
            es: {
              title: 'Revisar recordatorio de voz',
              recognized: 'Reconocido: ',
              date: ' · Fecha: ',
              askDate: ' · Indica la fecha y la hora si es necesario.'
            }
          };

          const voiceText = voiceTexts[lang] || voiceTexts.uk;

          document.getElementById('modalTitle').textContent = voiceText.title;
          document.getElementById('modal').classList.add('open');

          if (voiceStatus) {
            voiceStatus.textContent = voiceText.recognized + parsed.text +
              (parsed.hasDate
                ? voiceText.date + new Date(parsed.date).toLocaleString()
                : voiceText.askDate);
          }
      } catch (error) {
        const errorMessage = String(error?.message || error);

        if (/no match/i.test(errorMessage)) {
          if (voiceStatus) {
            voiceStatus.textContent = ({
              uk: 'Слів не розпізнано. Спробуй ще раз.',
              ru: 'Слова не распознаны. Попробуй ещё раз.',
              en: 'No speech was recognized. Please try again.',
              de: 'Keine Sprache erkannt. Bitte versuche es erneut.',
              fr: 'Aucune parole reconnue. Réessaie.',
              it: 'Nessuna parola riconosciuta. Riprova.',
              pl: 'Nie rozpoznano mowy. Spróbuj ponownie.',
              es: 'No se reconoció ninguna palabra. Inténtalo de nuevo.'
            })[lang] || 'Слів не розпізнано. Спробуй ще раз.';
          }
        } else {
          alert(
            'Помилка голосу:\n' +
            'message: ' + (error?.message || 'немає') + '\n' +
            'code: ' + (error?.code || 'немає') + '\n' +
            'name: ' + (error?.name || 'немає') + '\n' +
            'error: ' + String(error)
          );

          console.error('Native speech recognition error:', error);

            if (voiceStatus) {
            const errorLabels = {
              uk: 'Помилка: ',
              ru: 'Ошибка: ',
              en: 'Error: ',
              de: 'Fehler: ',
              fr: 'Erreur : ',
              it: 'Errore: ',
              pl: 'Błąd: ',
              es: 'Error: '
            };

            voiceStatus.textContent = (errorLabels[lang] || errorLabels.uk) + errorMessage;
          }
        }
      } finally {
        setMicListening(false);
        if (micTitle) micTitle.textContent = micText.title;
        if (micHint) micHint.textContent = micText.idleHint;
      }
    };
  }
  const sectionHead = document.querySelector('.section-head');
  if (sectionHead) {
    const button = document.createElement('button');
    button.className = 'secondary';
    const reminderButtonTexts = {
      uk: '🔔 Увімкнути системні нагадування',
      ru: '🔔 Включить системные напоминания',
      de: '🔔 Systemerinnerungen aktivieren',
      fr: '🔔 Activer les rappels système',
      it: '🔔 Attiva promemoria di sistema',
      en: '🔔 Enable system reminders',
      pl: '🔔 Włącz przypomnienia systemowe',
      es: '🔔 Activar recordatorios del sistema'
    };

      window.updateNativeReminderButtonLanguage = async () => {
      const language = localStorage.getItem('app-language') || 'uk';

      const texts = {
        uk: {
          disabled: '🔔 Увімкнути сповіщення',
          off: '🔕 Сповіщення вимкнені',
          exact: '⚠️ Дозволь точні нагадування в Android',
          blocked: '🚫 Сповіщення заблоковано'
        },
        ru: {
          disabled: '🔔 Включить уведомления',
          off: '🔕 Уведомления выключены',
          exact: '⚠️ Разреши точные напоминания в Android',
          blocked: '🚫 Уведомления заблокированы'
        },
        de: {
          disabled: '🔔 Benachrichtigungen aktivieren',
          off: '🔕 Benachrichtigungen ausgeschaltet',
          exact: '⚠️ Genaue Erinnerungen erlauben',
          blocked: '🚫 Benachrichtigungen blockiert'
        },
        fr: {
          disabled: '🔔 Activer les notifications',
          off: '🔕 Notifications désactivées',
          exact: '⚠️ Autoriser les rappels exacts',
          blocked: '🚫 Notifications bloquées'
        },
        it: {
          disabled: '🔔 Attiva le notifiche',
          off: '🔕 Notifiche disattivate',
          exact: '⚠️ Consenti promemoria esatti',
          blocked: '🚫 Notifiche bloccate'
        },
        en: {
          disabled: '🔔 Enable notifications',
          off: '🔕 Notifications turned off',
          exact: '⚠️ Allow exact reminders',
          blocked: '🚫 Notifications blocked'
        },
        pl: {
          disabled: '🔔 Włącz powiadomienia',
          off: '🔕 Powiadomienia wyłączone',
          exact: '⚠️ Zezwól na dokładne przypomnienia',
          blocked: '🚫 Powiadomienia zablokowane'
        },
        es: {
          disabled: '🔔 Activar notificaciones',
          off: '🔕 Notificaciones desactivadas',
          exact: '⚠️ Permitir recordatorios exactos',
          blocked: '🚫 Notificaciones bloqueadas'
        }
      };

      const t = texts[language] || texts.uk;
      const showWarning = message => {
        button.hidden = false;
        button.style.display = '';
        button.textContent = message;
      };
      const hideWarning = () => {
        button.hidden = true;
        button.style.display = 'none';
      };

      try {
        const permission = await LocalNotifications.checkPermissions();

        if (permission.display === 'denied') {
          showWarning(t.blocked);
          return;
        }

        if (permission.display !== 'granted') {
          showWarning(t.disabled);
          return;
        }

        if (localStorage.getItem('reminders-enabled') === 'false') {
          showWarning(t.off);
          return;
        }

        if (await hasExactAlarmPermission()) {
          hideWarning();
        } else {
          showWarning(t.exact);
        }

      } catch (error) {
        console.error('Reminder button status error:', error);
        showWarning(t.disabled);
      }
    };

    window.updateNativeReminderButtonLanguage();
    button.hidden = true;
    button.style.display = 'none';
    button.style.width = '100%';
    button.style.margin = '0 0 6px';
    const reminderAnchor = document.getElementById('filters') || sectionHead;
    reminderAnchor.insertAdjacentElement('afterend', button);
    const status = document.createElement('div');
    status.className = 'status';
    status.style.margin = '0 0 12px';
    button.insertAdjacentElement('afterend', status);
    function getNotes() {
      try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
      catch { return []; }
    }
    const importButton = document.getElementById('importBackup');
    if (importButton) {
      importButton.onclick = async () => {
        try {
          const quickStatus = document.getElementById('quickStatus');
          if (quickStatus) quickStatus.textContent = 'Відкриваю вибір резервної копії…';
          const { FilePicker } = await import('@capawesome/capacitor-file-picker');
          const picked = await FilePicker.pickFiles({
            types: ['application/json', 'application/octet-stream'],
            limit: 1,
            readData: true
          });
          const file = picked && picked.files && picked.files[0];
          if (!file) {
            if (quickStatus) quickStatus.textContent = 'Файл не вибрано.';
            return;
          }
          if (!file.data) throw new Error('Не вдалося прочитати файл. Спробуй вибрати JSON-файл із папки «Завантаження».');
          const base64 = String(file.data).includes(',') ? String(file.data).split(',').pop() : String(file.data);
          const binary = atob(base64);
          const bytes = new Uint8Array(binary.length);
          for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
          const text = new TextDecoder('utf-8').decode(bytes);
          const backup = JSON.parse(text);
          const incoming = Array.isArray(backup) ? backup : (backup && Array.isArray(backup.notes) ? backup.notes : null);
          if (!incoming) throw new Error('Це не файл резервної копії «Пам’ятай».');
          const merged = getNotes();
          const fingerprints = new Set(merged.map(n => [String(n.text || '').trim().toLowerCase(), String(n.category || ''), String(n.date || ''), String(n.created || '')].join('\u241f')));
          const ids = new Set(merged.map(n => String(n.id)));
          let added = 0;
          let duplicates = 0;
          let invalid = 0;

          const incomingCount = incoming.length;
          const existingCountBefore = merged.length;

          for (const raw of incoming) {
            if (!raw || typeof raw.text !== 'string' || !raw.text.trim()) {
              invalid++;
              continue;
            }

            const item = {
              ...raw,
              text: raw.text.trim(),
              category: typeof raw.category === 'string' ? raw.category : 'Інше',
              date: typeof raw.date === 'string' ? raw.date : '',
              created: typeof raw.created === 'string' ? raw.created : new Date().toISOString(),
              done: Boolean(raw.done)
            };

            const fingerprint = [
              item.text.toLowerCase(),
              String(item.category),
              item.date,
              item.created
            ].join('\u241f');

            if (fingerprints.has(fingerprint)) {
              duplicates++;
              continue;
            }

            if (item.id === undefined || item.id === null || ids.has(String(item.id))) {
              item.id = Date.now() + Math.random();
            }

            ids.add(String(item.id));
            fingerprints.add(fingerprint);
            merged.push(item);
            added++;
          }

          if (added > 0) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
          }

          const savedAfter = getNotes();

          if (quickStatus) {
            quickStatus.textContent =
              'Діагностика імпорту: ' +
              'У файлі: ' + incomingCount +
              '. Було в застосунку: ' + existingCountBefore +
              '. Додано: ' + added +
              '. Дублікатів: ' + duplicates +
              '. Некоректних: ' + invalid +
              '. У сховищі після імпорту: ' + savedAfter.length + '.';
          }

          setTimeout(() => window.location.reload(), 1200);
        } catch (error) {
          console.error('Native backup import error:', error);
          const quickStatus = document.getElementById('quickStatus');
          if (quickStatus) quickStatus.textContent = 'Не вдалося імпортувати файл: ' + (error && error.message ? error.message : 'невідома помилка');
          else alert('Не вдалося імпортувати файл резервної копії.');
        }
      };
    }
    const exportButton = document.getElementById('exportBackup');
    if (exportButton) {
      exportButton.onclick = async () => {
        const quickStatus = document.getElementById('quickStatus');
        let exportStage = 'початок';
        try {
          if (quickStatus) quickStatus.textContent = 'Починаю експорт…';

          exportStage = 'завантаження Filesystem';
          const { Filesystem, Directory, Encoding } = await import('@capacitor/filesystem');

          exportStage = 'завантаження Share';
          const { Share } = await import('@capacitor/share');

          exportStage = 'підготовка даних';
          const payload = {
            format: 'pamyatai-backup',
            version: 1,
            exportedAt: new Date().toISOString(),
            notes: getNotes()
          };
          const fileName = 'pamyatai-backup-' + new Date().toISOString().slice(0, 10) + '.json';

          exportStage = 'запис файлу';
          const file = await Filesystem.writeFile({
            path: fileName,
            data: JSON.stringify(payload, null, 2),
            encoding: Encoding.UTF8,
            directory: Directory.Cache,
            recursive: true
          });

          exportStage = 'відкриття меню збереження';
          await Share.share({
            title: 'Резервна копія «Пам’ятай»',
            text: 'Збережи цей файл у надійному місці.',
            files: [file.uri],
            dialogTitle: 'Зберегти резервну копію'
          });

          if (quickStatus) quickStatus.textContent = 'Вибери програму для збереження резервної копії.';
        } catch (error) {
          console.error('Native backup export error:', error);
          const details = error?.message || (error ? String(error) : 'невідома помилка');
          if (quickStatus) quickStatus.textContent = 'Помилка на кроці «' + exportStage + '»: ' + details;
        }
      };
    }
    function notificationId(value) {
      let hash = 2166136261; 
      for (const ch of String(value)) { hash ^= ch.charCodeAt(0); hash = Math.imul(hash, 16777619); }
      return (hash >>> 0) % 2000000000 + 1;
    }
  async function syncReminders() {
    const language = localStorage.getItem('app-language') || 'uk';
    const statusTexts = {
      uk: {
        scheduled: count => 'Заплановано нагадувань: ' + count,
        none: 'Немає майбутніх нагадувань.',
        warning: 'Увага: Android не дозволив точний час. ',
        error: 'Не вдалося запланувати нагадування. Перевір дозволи сповіщень.'
      },
      ru: {
        scheduled: count => 'Запланировано напоминаний: ' + count,
        none: 'Нет будущих напоминаний.',
        warning: 'Внимание: Android не разрешил точное время. ',
        error: 'Не удалось запланировать напоминания. Проверь разрешения уведомлений.'
      },
      de: {
        scheduled: count => 'Geplante Erinnerungen: ' + count,
        none: 'Keine kommenden Erinnerungen.',
        warning: 'Achtung: Android hat die genaue Uhrzeit nicht erlaubt. ',
        error: 'Erinnerungen konnten nicht geplant werden. Prüfe die Benachrichtigungsrechte.'
      },
      fr: {
        scheduled: count => 'Rappels planifiés : ' + count,
        none: 'Aucun rappel à venir.',
        warning: 'Attention : Android n’a pas autorisé l’heure exacte. ',
        error: 'Impossible de planifier les rappels. Vérifie les autorisations de notification.'
      },
      it: {
        scheduled: count => 'Promemoria pianificati: ' + count,
        none: 'Nessun promemoria imminente.',
        warning: 'Attenzione: Android non ha consentito l’orario esatto. ',
        error: 'Impossibile pianificare i promemoria. Controlla i permessi delle notifiche.'
      },
      en: {
        scheduled: count => 'Scheduled reminders: ' + count,
        none: 'No upcoming reminders.',
        warning: 'Warning: Android did not allow exact timing. ',
        error: 'Could not schedule reminders. Check notification permissions.'
      },
      pl: {
        scheduled: count => 'Zaplanowane przypomnienia: ' + count,
        none: 'Brak nadchodzących przypomnień.',
        warning: 'Uwaga: Android nie zezwolił na dokładny czas. ',
        error: 'Nie udało się zaplanować przypomnień. Sprawdź uprawnienia powiadomień.'
      },
      es: {
        scheduled: count => 'Recordatorios programados: ' + count,
        none: 'No hay recordatorios próximos.',
        warning: 'Atención: Android no permitió la hora exacta. ',
        error: 'No se pudieron programar los recordatorios. Revisa los permisos de notificación.'
      }
    };
    const st = statusTexts[language] || statusTexts.uk;

    try {
      if (localStorage.getItem('reminders-enabled') === 'false') {
        await LocalNotifications.cancelAll();
        status.textContent = '';
        await window.updateNativeReminderButtonLanguage();
        return;
      }

       const permission = await LocalNotifications.checkPermissions();

      if (permission.display !== 'granted') {
        status.textContent = '';
        await window.updateNativeReminderButtonLanguage();
        return;
      }

      if (!(await hasExactAlarmPermission())) {
        status.textContent = '';
        await window.updateNativeReminderButtonLanguage();
        return;
      }
      const notes = getNotes();
      const now = Date.now();

      const dayKey = value => {
        const d = new Date(value);
        return d.getFullYear() + '-' +
          String(d.getMonth() + 1).padStart(2, '0') + '-' +
          String(d.getDate()).padStart(2, '0');
      };

       const schedules = [];

       for (const note of notes) {
        if (!note.date || note.done) continue;

         const eventTime = new Date(note.date).getTime();
         if (!Number.isFinite(eventTime) || eventTime <= now) continue;

         const language = localStorage.getItem('app-language') || 'uk';
         const titles = {
           uk: { atTime: '🔔 Зараз', oneHour: '🔔 За годину', oneDay: '🔔 Завтра' },
           ru: { atTime: '🔔 Сейчас', oneHour: '🔔 Через час', oneDay: '🔔 Завтра' },
           de: { atTime: '🔔 Jetzt', oneHour: '🔔 In einer Stunde', oneDay: '🔔 Morgen' },
           fr: { atTime: '🔔 Maintenant', oneHour: '🔔 Dans une heure', oneDay: '🔔 Demain' },
           it: { atTime: '🔔 Adesso', oneHour: '🔔 Tra un’ora', oneDay: '🔔 Domani' },
           en: { atTime: '🔔 Now', oneHour: '🔔 In one hour', oneDay: '🔔 Tomorrow' },
           pl: { atTime: '🔔 Teraz', oneHour: '🔔 Za godzinę', oneDay: '🔔 Jutro' },
           es: { atTime: '🔔 Ahora', oneHour: '🔔 Dentro de una hora', oneDay: '🔔 Mañana' }
         };
         const title = titles[language] || titles.uk;
         const hourMs = 60 * 60 * 1000;
         const created = note.created ? new Date(note.created).getTime() : now;
         const body = String(note.text || 'У тебе є нагадування!');

         const reminders = [
           {
             key: 'atTime',
             title: title.atTime,
             time: eventTime,
             message: body
           },
           {
             key: 'oneHour',
             title: title.oneHour,
             time: eventTime - hourMs,
             message: body
           }
         ];

         const dayBefore = eventTime - 24 * hourMs;
         if (
           dayBefore > now &&
           (!Number.isFinite(created) || dayBefore + 60 * 1000 >= created)
         ) {
           reminders.push({
             key: 'oneDay',
             title: title.oneDay,
             time: dayBefore,
             message: body
           });
         }

         for (const reminder of reminders) {
           if (reminder.time <= now) continue;

           schedules.push({
             id: notificationId(String(note.id) + ':' + reminder.key),
             title: reminder.title,
             body: String(reminder.message || note.text || 'У тебе є нагадування!').slice(0, 500),
             schedule: {
               at: new Date(reminder.time),
               allowWhileIdle: true
             },
             extra: {
               noteId: String(note.id)
             }
           });
         }
       }

       await LocalNotifications.cancelAll();

       schedules.sort((left, right) => left.schedule.at - right.schedule.at);

       let truncated = false;
       if (isIOS() && schedules.length > IOS_NOTIFICATION_LIMIT) {
         schedules.length = IOS_NOTIFICATION_LIMIT;
         truncated = true;
       }

       let scheduleWarning = null;

       if (schedules.length) {
         const scheduleResult = await LocalNotifications.schedule({
           notifications: schedules
         });
         scheduleWarning = scheduleResult.warning || null;
       }

       const limitTexts = {
         uk: 'На iPhone заплановано лише найближчі нагадування.',
         ru: 'На iPhone запланированы только ближайшие напоминания.',
         de: 'Auf dem iPhone sind nur die nächsten Erinnerungen geplant.',
         fr: 'Sur iPhone, seuls les rappels les plus proches sont planifiés.',
         it: 'Su iPhone sono pianificati solo i promemoria più vicini.',
         en: 'On iPhone, only the nearest reminders are scheduled.',
         pl: 'Na iPhonie zaplanowano tylko najbliższe przypomnienia.',
         es: 'En el iPhone solo se programan los recordatorios más cercanos.'
       };

       status.textContent = scheduleWarning
         ? st.warning + scheduleWarning.message
         : schedules.length
           ? st.scheduled(schedules.length) + (truncated ? ' ' + (limitTexts[language] || limitTexts.uk) : '')
           : st.none;
       await window.updateNativeReminderButtonLanguage();

     } catch (error) {
      console.error('Local reminder error:', error);
      status.textContent = st.error;
    }
  }
     const settingsNotificationButton = document.getElementById('notificationToggle');

    if (settingsNotificationButton) {
      async function updateSettingsNotificationButton() {
       const permission = await LocalNotifications.checkPermissions();
        const enabled = localStorage.getItem('reminders-enabled') !== 'false';

        if (permission.display === 'denied') {
          settingsNotificationButton.textContent = 'Сповіщення заблоковано';
        } else if (!enabled) {
          settingsNotificationButton.textContent = '🔕 Сповіщення вимкнено';
        } else if (permission.display === 'granted') {
          settingsNotificationButton.textContent = '🔔 Сповіщення ввімкнено';
        } else {
          settingsNotificationButton.textContent = '🔔 Увімкнути сповіщення';
        }
      }

      settingsNotificationButton.addEventListener('click', async () => {
        const enabled = localStorage.getItem('reminders-enabled') !== 'false';

        if (enabled) {
          localStorage.setItem('reminders-enabled', 'false');
          await LocalNotifications.cancelAll();
          await syncReminders();
        } else {
          let permission = await LocalNotifications.checkPermissions();
          if (permission.display !== 'granted') {
            permission = await LocalNotifications.requestPermissions();
          }
          if (permission.display !== 'granted') {
            settingsNotificationButton.textContent = 'Сповіщення заблоковано';
            await window.updateNativeReminderButtonLanguage();
            return;
          }
          localStorage.setItem('reminders-enabled', 'true');
          await syncReminders();
        }

        await updateSettingsNotificationButton();
        await window.updateNativeReminderButtonLanguage();
      });

      updateSettingsNotificationButton();
    }
     const analyticsSettingsButton = document.getElementById('analyticsToggle');
    const analyticsSettingsText = document.getElementById('analyticsSettingsText');

    if (analyticsSettingsButton) {
      async function updateAnalyticsSettingsButton() {
        const consent = localStorage.getItem(ANALYTICS_CONSENT_KEY);

        const analyticsTexts = {
          uk: {
            on: '🔕 Вимкнути статистику',
            off: '📊 Увімкнути статистику',
            enabled: 'Статистика використання ввімкнена. Особистий вміст нагадувань та аудіо не передаються.',
            disabled: 'Статистика використання вимкнена. Можеш дозволити збір статистики в будь-який момент.'
          },
          ru: {
            on: '🔕 Выключить статистику',
            off: '📊 Включить статистику',
            enabled: 'Статистика использования включена. Личное содержимое напоминаний и аудио не передаются.',
            disabled: 'Статистика использования выключена. Можно разрешить сбор статистики в любой момент.'
          },
          de: {
            on: '🔕 Statistik ausschalten',
            off: '📊 Statistik einschalten',
            enabled: 'Nutzungsstatistik ist eingeschaltet. Erinnerungstexte und Audio werden nicht übertragen.',
            disabled: 'Nutzungsstatistik ist ausgeschaltet. Du kannst sie jederzeit erlauben.'
          },
          fr: {
            on: '🔕 Désactiver les statistiques',
            off: '📊 Activer les statistiques',
            enabled: 'Les statistiques d’utilisation sont activées. Les textes et l’audio ne sont pas transmis.',
            disabled: 'Les statistiques d’utilisation sont désactivées. Tu peux les autoriser à tout moment.'
          },
          it: {
            on: '🔕 Disattiva statistiche',
            off: '📊 Attiva statistiche',
            enabled: 'Le statistiche di utilizzo sono attive. Testi e audio non vengono trasmessi.',
            disabled: 'Le statistiche di utilizzo sono disattivate. Puoi attivarle in qualsiasi momento.'
          },
          en: {
            on: '🔕 Turn statistics off',
            off: '📊 Turn statistics on',
            enabled: 'Usage statistics are on. Reminder text and audio are not transmitted.',
            disabled: 'Usage statistics are off. You can allow them at any time.'
          },
          pl: {
            on: '🔕 Wyłącz statystyki',
            off: '📊 Włącz statystyki',
            enabled: 'Statystyki użytkowania są włączone. Treść przypomnień i audio nie są przesyłane.',
            disabled: 'Statystyki użytkowania są wyłączone. Możesz je włączyć w dowolnej chwili.'
          },
          es: {
            on: '🔕 Desactivar estadísticas',
            off: '📊 Activar estadísticas',
            enabled: 'Las estadísticas de uso están activadas. No se transmiten textos ni audio.',
            disabled: 'Las estadísticas de uso están desactivadas. Puedes permitirlas en cualquier momento.'
          }
        };
        const analyticsText = analyticsTexts[getAppLanguage()] || analyticsTexts.uk;

        analyticsSettingsButton.textContent =
          consent === 'granted' ? analyticsText.on : analyticsText.off;

        if (analyticsSettingsText) {
          analyticsSettingsText.textContent =
            consent === 'granted' ? analyticsText.enabled : analyticsText.disabled;
        }
      }

      analyticsSettingsButton.addEventListener('click', async () => {
        const currentConsent = localStorage.getItem(ANALYTICS_CONSENT_KEY);
        const newConsent = currentConsent === 'granted' ? 'denied' : 'granted';

        try {
          localStorage.setItem(ANALYTICS_CONSENT_KEY, newConsent);
          await applyAnalyticsConsent(newConsent);
          if (newConsent === 'granted') {
            await window.setAppAnalyticsLanguage(getAppLanguage());
            await window.logAppAnalytics('analytics_enabled');
          }
          await updateAnalyticsSettingsButton();
        } catch (error) {
          console.error('Analytics settings error:', error);
          const analyticsErrorTexts = {
            uk: 'Не вдалося змінити налаштування статистики.',
            ru: 'Не удалось изменить настройки статистики.',
            de: 'Die Statistikeinstellung konnte nicht geändert werden.',
            fr: 'Impossible de modifier le réglage des statistiques.',
            it: 'Non è stato possibile cambiare l’impostazione delle statistiche.',
            en: 'Could not change the statistics setting.',
            pl: 'Nie udało się zmienić ustawienia statystyk.',
            es: 'No se pudo cambiar el ajuste de estadísticas.'
          };
          alert(analyticsErrorTexts[getAppLanguage()] || analyticsErrorTexts.uk);
        }
      });

      window.updateAnalyticsSettingsButton = updateAnalyticsSettingsButton;
      updateAnalyticsSettingsButton();
    }
     
     button.addEventListener('click', async () => {
      try {
        let permission = await LocalNotifications.checkPermissions();

        if (permission.display !== 'granted') {
          permission = await LocalNotifications.requestPermissions();
        }

        if (permission.display !== 'granted') {
          status.textContent = 'Дозволь сповіщення для застосунку в налаштуваннях телефону.';
          await window.updateNativeReminderButtonLanguage();
          return;
        }

        if (isAndroid() && !(await hasExactAlarmPermission())) {
          status.textContent = 'Дозволь точні нагадування в налаштуваннях Android.';
          await LocalNotifications.changeExactNotificationSetting();

          if (!(await hasExactAlarmPermission())) {
            await window.updateNativeReminderButtonLanguage();
            return;
          }
        }

        localStorage.setItem('reminders-enabled', 'true');
        status.textContent = 'Перевіряю та планую нагадування…';

        await syncReminders();
        await window.updateNativeReminderButtonLanguage();

      } catch (error) {
        console.error('Enable reminders error:', error);
        status.textContent = 'Не вдалося ввімкнути сповіщення.';
        await window.updateNativeReminderButtonLanguage();
      }
    });
    LocalNotifications.addListener('localNotificationActionPerformed', action => {
      const noteId = action.notification.extra?.noteId;
      if (noteId && typeof window.openReminderNote === 'function') {
        window.openReminderNote(noteId);
      }
    });
    const refreshSoon = () => setTimeout(syncReminders, 600);
    document.getElementById('saveNote')?.addEventListener('click', refreshSoon);
    document.getElementById('quickAdd')?.addEventListener('click', refreshSoon);
    document.getElementById('notesGrid')?.addEventListener('click', refreshSoon);
    setTimeout(async () => {
       const permission = await LocalNotifications.checkPermissions();
      if (permission.display === 'granted') await syncReminders();
    }, 800);
  }
}
