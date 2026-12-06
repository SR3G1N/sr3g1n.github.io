
// 1. Плавное появление элементов при прокрутке

const animatedElements = document.querySelectorAll(
    '.section, .hero-content, .hero-visual'
);

animatedElements.forEach(element => {
    element.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

animatedElements.forEach(element => {
    observer.observe(element);
});


// 2. Подсветка активного пункта меню

const navigationLinks = document.querySelectorAll('.navigation a');

const sections = document.querySelectorAll(
    'main section[id]'
);

const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
                link.classList.remove('active');

                if (link.getAttribute('href') === `#${entry.target.id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}, {
    rootMargin: '-30% 0px -60% 0px'
});

sections.forEach(section => {
    sectionObserver.observe(section);
});


// 3. Эффект прокрутки шапки

const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});


// 4. Текущий год в подвале

const footer = document.querySelector('footer');

if (footer) {
    footer.querySelector('p').textContent =
        `PERSONAL IT PORTFOLIO © ${new Date().getFullYear()}`;
}

console.log('Personal IT Portfolio успешно загружен!');

/* API PLAYGROUND */

const apiEndpoints = {
    user: {
        method: 'GET',
        url: '/users/1'
    },
    projects: {
        method: 'GET',
        url: '/projects'
    },
    message: {
        method: 'POST',
        url: '/messages'
    }
};

const endpointButtons = document.querySelectorAll('.endpoint');
const apiMethod = document.getElementById('api-method');
const apiUrl = document.getElementById('api-url');
const requestInput = document.getElementById('request-input');
const responseOutput = document.getElementById('response-output');
const jsonCode = document.querySelector('.json-code');
const responseStatus = document.getElementById('response-status');
const responseTime = document.getElementById('response-time');
const responseSize = document.getElementById('response-size');
const responseHeaders = document.getElementById('response-headers');
const requestHeaders = document.getElementById('request-headers');
const sendRequest = document.getElementById('send-request');
const copyResponse = document.getElementById('copy-response');
const downloadResponse = document.getElementById('download-response');

// КОПИРОВАНИЕ ОТВЕТА
copyResponse.addEventListener('click', () => {
    const responseText = responseOutput.textContent;

    navigator.clipboard.writeText(responseText)
        .then(() => {
            copyResponse.textContent = 'Скопировано!';

            setTimeout(() => {
                copyResponse.textContent = 'Копировать ответ';
            }, 2000);
        })
        .catch(error => {
            console.error('Ошибка копирования:', error);
            copyResponse.textContent = 'Ошибка копирования';
        });
});


// СКАЧИВАНИЕ JSON
downloadResponse.addEventListener('click', () => {
    const responseText = responseOutput.textContent;

    const blob = new Blob(
        [responseText],
        { type: 'application/json' }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'api-response.json';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    URL.revokeObjectURL(url);
});

let selectedEndpoint = 'user';
function updateRequestHeaders() {
    const endpoint = apiEndpoints[selectedEndpoint];

    const headers = {
        'Accept': 'application/json'
    };

    if (endpoint.method === 'POST') {
        headers['Content-Type'] = 'application/json';
    }

    const requestInfo = `${endpoint.method} ${endpoint.url}`;

const headersInfo = Object.entries(headers)
    .map(([name, value]) => `${name}: ${value}`)
    .join('\n');

requestHeaders.textContent =
    requestInfo + '\n\n' + headersInfo;
}
updateRequestHeaders();
// Переключение режимов API

let apiMode = 'demo';

const modeButtons = document.querySelectorAll('.mode-button');

modeButtons.forEach(button => {
    button.addEventListener('click', () => {
        apiMode = button.dataset.mode;

        modeButtons.forEach(item => {
            item.classList.remove('active');
        });

        button.classList.add('active');

 jsonCode.textContent =
    apiMode === 'demo'
        ? 'Режим DEMO активирован'
        : 'Режим REAL API активирован';

        responseStatus.textContent = 'Ожидание запроса';
        responseStatus.className = 'response-status';

        console.log('API Mode:', apiMode);
    });
});

// Выбор endpoint

endpointButtons.forEach(button => {
    button.addEventListener('click', () => {

        selectedEndpoint = button.dataset.endpoint;

updateRequestHeaders();
        endpointButtons.forEach(item => {
            item.classList.remove('active');
        });

        button.classList.add('active');

        const endpoint = apiEndpoints[selectedEndpoint];

        apiMethod.textContent = endpoint.method;
        apiMethod.className = `method ${endpoint.method.toLowerCase()}`;

        apiUrl.textContent = endpoint.url;

        requestInput.disabled = endpoint.method === 'GET';

        jsonCode.textContent = 'Нажмите «Выполнить запрос»';
        responseStatus.textContent = 'Ожидание запроса';
        responseStatus.className = 'response-status';
    });
});

// Выполнение демонстрационного запроса

sendRequest.addEventListener('click', () => {
if (apiMode === 'real') {
    const endpoint = apiEndpoints[selectedEndpoint];

    const realUrls = {
        user: 'https://jsonplaceholder.typicode.com/users/1',
        projects: 'https://jsonplaceholder.typicode.com/posts'
    };
if (selectedEndpoint === 'message') {

    let requestData;

    try {
        requestData = JSON.parse(requestInput.value);
    } catch (error) {
        responseStatus.textContent = '400 Bad Request';
        responseStatus.className = 'response-status error';
        responseOutput.textContent = 'Некорректный JSON';
        return;
    }

    responseStatus.textContent = 'Отправка POST-запроса...';
const requestStart = performance.now();
    fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestData)
    })
    .then(response => {
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const headersText = [...response.headers.entries()]
        .map(([name, value]) => `${name}: ${value}`)
        .join('\n');

    responseHeaders.textContent =
        headersText || 'Заголовки не получены';

    return response.json();
})
    .then(data => {
        const requestDuration = (
    performance.now() - requestStart
).toFixed(2);

responseTime.innerHTML =
    `Response time: <span>${requestDuration} ms</span>`;
        const jsonSize = new Blob([
    JSON.stringify(data)
]).size;

const sizeInKB = (jsonSize / 1024).toFixed(2);

responseSize.textContent =
    `Response size: ${sizeInKB} KB`;
        responseStatus.textContent = '201 Created';
        responseStatus.className = 'response-status success';

jsonCode.innerHTML = highlightJSON(data);

        console.log('POST API Response:', data);
    })
    .catch(error => {
        responseStatus.textContent = 'Ошибка запроса';
        responseStatus.className = 'response-status error';

        jsonCode.textContent = error.message;
    });

    return;
}

    responseStatus.textContent = 'Выполняется запрос...';
const requestStart = performance.now();
    fetch(realUrls[selectedEndpoint])
        .then(response => {
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const headersText = [...response.headers.entries()]
        .map(([name, value]) => `${name}: ${value}`)
        .join('\n');

    responseHeaders.textContent =
        headersText || 'Заголовки не получены';

    return response.json();
})
        .then(data => {
            responseStatus.textContent = '200 OK';
            const requestDuration = (
    performance.now() - requestStart
).toFixed(2);

responseTime.innerHTML =
    `Response time: <span>${requestDuration} ms</span>`;
    const jsonSize = new Blob([
    JSON.stringify(data)
]).size;

const sizeInKB = (jsonSize / 1024).toFixed(2);

responseSize.textContent =
    `Response size: ${sizeInKB} KB`;
            responseStatus.className = 'response-status success';

jsonCode.innerHTML = highlightJSON(data);

            console.log('Real API:', endpoint.url, data);
        })
        .catch(error => {
            responseStatus.textContent = 'Ошибка запроса';
            responseStatus.className = 'response-status error';

            jsonCode.textContent = error.message;
        });

    return;
}
    sendRequest.disabled = true;
    sendRequest.textContent = 'Выполняется...';

    setTimeout(() => {

        const endpoint = apiEndpoints[selectedEndpoint];

        let response;

        if (selectedEndpoint === 'user') {
            response = {
                id: 1,
                name: 'Sergey',
                role: 'IT Specialist',
                skills: ['System Analysis', 'API', 'SQL'],
                status: 'active'
            };
        }

        if (selectedEndpoint === 'projects') {
            response = {
                total: 2,
                projects: [
                    { id: 1, name: 'API Integration', status: 'demo' },
                    { id: 2, name: 'Automation System', status: 'demo' }
                ]
            };
        }

        if (selectedEndpoint === 'message') {
            try {
                const requestData = JSON.parse(requestInput.value);

                response = {
                    id: 1024,
                    status: 'created',
                    message: 'Запрос успешно обработан',
                    receivedData: requestData
                };

            } catch (error) {
    responseStatus.textContent = '400 Bad Request';
    responseStatus.className = 'response-status error';

    jsonCode.innerHTML = highlightJSON({
        error: 'Invalid JSON',
        message: 'Проверьте синтаксис тела запроса'
    });

    sendRequest.disabled = false;
    sendRequest.textContent = 'Выполнить запрос';

    return;
}
      }  

        responseStatus.textContent =
            selectedEndpoint === 'message' ? '201 Created' : '200 OK';

        responseStatus.className = 'response-status success';
        jsonCode.innerHTML = highlightJSON(response);

        console.log('Demo API request:', endpoint.method, endpoint.url);

        sendRequest.disabled = false;
        sendRequest.textContent = 'Выполнить запрос';

    }, 1000);

});
console.log("API PLAYGROUND LOADED");

/* JSON SYNTAX HIGHLIGHTING */

function highlightJSON(data) {
    const json = JSON.stringify(data, null, 2);

    const escaped = json.replace(/[&<>"']/g, char => {
        const entities = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#39;'
        };

        return entities[char];
    });

    return escaped.replace(
        /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/g,
        (match, quoted, colon, literal) => {

            if (quoted) {
                if (colon) {
                    return `<span class="json-key">${quoted}</span>${colon}`;
                }

                return `<span class="json-string">${quoted}</span>`;
            }

            if (literal === 'true' || literal === 'false') {
                return `<span class="json-boolean">${literal}</span>`;
            }

            if (literal === 'null') {
                return `<span class="json-null">${literal}</span>`;
            }

            return `<span class="json-number">${match}</span>`;
        }
    );
}
// REAL API TEST

async function testRealAPI() {
    try {
        const response = await fetch(
            'https://jsonplaceholder.typicode.com/users/1'
        );

        const data = await response.json();

        console.log('HTTP Status:', response.status);
        console.log('API Response:', data);

    } catch (error) {
        console.error('API Error:', error);
    }
}

testRealAPI();
// 2. Раскрытие карточек навыков

const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('click', () => {
        card.classList.toggle('active');
    });
});

// 3. CONTACT OPTIONS

const contactOpen = document.getElementById('contact-open');
const contactOptions = document.getElementById('contact-options');

contactOpen.addEventListener('click', () => {
    contactOptions.classList.toggle('active');
});

// Копирование контактов
const contactButtons = document.querySelectorAll('.contact-option[data-copy]');

contactButtons.forEach(button => {
    button.addEventListener('click', async () => {
        const value = button.dataset.copy;

        try {
            await navigator.clipboard.writeText(value);

            showContactNotification('Скопировано: ' + value);
        } catch (error) {
            showContactNotification('Не удалось скопировать');
        }
    });
});

// Уведомление
function showContactNotification(message) {
    let notification = document.getElementById('contact-notification');

    if (!notification) {
        notification = document.createElement('div');
        notification.id = 'contact-notification';
        notification.className = 'contact-notification';
        document.body.appendChild(notification);
    }

    notification.textContent = message;
    notification.classList.add('visible');

    clearTimeout(window.contactNotificationTimer);

    window.contactNotificationTimer = setTimeout(() => {
        notification.classList.remove('visible');
    }, 2500);
}
