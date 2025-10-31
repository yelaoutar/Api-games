const endpoints = [
            {
                id: 'register',
                method: 'POST',
                path: '/register',
                title: 'Register User',
                description: 'Create a new user account with username and password',
                parameters: [
                    { name: 'username', type: 'string', required: true, description: 'Unique username for the account', location: 'body' },
                    { name: 'password', type: 'string', required: true, description: 'Password for the account', location: 'body' }
                ],
                requestExample: `{
  "username": "Youssef",
  "password": "yousef182@"
}`,
                responseExample: `{
  "success": "User added."
}`,
                statusCodes: [
                    { code: 201, description: 'User created successfully' },
                    { code: 500, description: 'Failed to update user data' },
                    { code: 505, description: 'Username already taken' }
                ]
            },
            {
                id: 'login',
                method: 'POST',
                path: '/login',
                title: 'Login User',
                description: 'Authenticate user and receive JWT token',
                parameters: [
                    { name: 'username', type: 'string', required: true, description: 'Username for authentication', location: 'body' },
                    { name: 'password', type: 'string', required: true, description: 'Password for authentication', location: 'body' }
                ],
                requestExample: `{
  "username": "Youssef",
  "password": "yousef182@"
}`,
                responseExample: `{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}`,
                statusCodes: [
                    { code: 200, description: 'Login successful, token returned' },
                    { code: 400, description: 'Username does not exist' },
                    { code: 401, description: 'Incorrect password' },
                    { code: 500, description: 'Internal server error' }
                ]
            },
            {
                id: 'games',
                method: 'GET',
                path: '/games',
                title: 'Get All Games',
                description: 'Retrieve a list of all available games',
                responseExample: `[
  {
    "id": 1,
    "name": "The Witcher 3",
    "rating": 90,
    "summary": "An epic RPG adventure...",
    "genres": ["RPG", "Action"],
    "cover": "https://example.com/cover.jpg",
    "release_date": "2015"
  }
]`,
                statusCodes: [
                    { code: 200, description: 'Successfully retrieved games list' }
                ]
            },
            {
                id: 'filter',
                method: 'GET',
                path: '/filter',
                title: 'Filter Game by Name',
                description: 'Find a specific game by name using AI-powered search',
                parameters: [
                    { name: 'name', type: 'string', required: true, description: 'Name or partial name of the game', location: 'query' }
                ],
                requestExample: `curl --location 'https://api-games-hawy.onrender.com/filter?name=witcher'`,
                responseExample: `{
  "id": 1,
  "name": "The Witcher 3",
  "rating": 90,
  "summary": "An epic RPG adventure...",
  "genres": ["RPG", "Action"],
  "cover": "https://example.com/cover.jpg",
  "release_date": "2015"
}`,
                statusCodes: [
                    { code: 200, description: 'Game found and returned' },
                    { code: 400, description: 'Missing name query parameter' },
                    { code: 404, description: 'Game not found' },
                    { code: 500, description: 'Internal server error' }
                ]
            },
            {
                id: 'genres',
                method: 'GET',
                path: '/genres',
                title: 'Get All Genres',
                description: 'Retrieve a list of all unique game genres',
                responseExample: `[
  "RPG",
  "Action",
  "Adventure",
  "Strategy",
  "Simulation"
]`,
                statusCodes: [
                    { code: 200, description: 'Successfully retrieved genres list' }
                ]
            },
            {
                id: 'random',
                method: 'GET',
                path: '/random',
                title: 'Get Random Game',
                description: 'Get a randomly selected game from the database',
                responseExample: `{
  "id": 5,
  "name": "Cyberpunk 2077",
  "rating": 78,
  "summary": "An open-world action-adventure...",
  "genres": ["RPG", "Action"],
  "cover": "https://example.com/cyberpunk.jpg",
  "release_date": "2020"
}`,
                statusCodes: [
                    { code: 200, description: 'Random game returned successfully' }
                ]
            },
            {
                id: 'bygenre',
                method: 'GET',
                path: '/ByGenre',
                title: 'Get Games by Genre',
                description: 'Filter games by a specific genre',
                parameters: [
                    { name: 'genre', type: 'string', required: true, description: 'Genre to filter by', location: 'query' }
                ],
                requestExample: `curl --location 'https://api-games-hawy.onrender.com/ByGenre?genre=RPG'`,
                responseExample: `[
  {
    "id": 1,
    "name": "The Witcher 3",
    "rating": 90,
    "summary": "An epic RPG adventure...",
    "genres": ["RPG", "Action"],
    "cover": "https://example.com/cover.jpg",
    "release_date": "2015"
  }
]`,
                statusCodes: [
                    { code: 200, description: 'Games found for the genre' },
                    { code: 404, description: 'Genre does not exist' }
                ]
            },
            {
                id: 'bydate',
                method: 'GET',
                path: '/ByDate',
                title: 'Get Games by Release Date',
                description: 'Filter games by their release date',
                parameters: [
                    { name: 'date', type: 'string', required: true, description: 'Release date in YYYY format', location: 'query' }
                ],
                requestExample: `curl --location 'https://api-games-hawy.onrender.com/ByDate?date=2015'`,
                responseExample: `[
  {
    "id": 1,
    "name": "The Witcher 3",
    "rating": 93,
    "genres": ["RPG", "Action"],
    "cover": "https://example.com/cover.jpg",
    "release_date": "2015"
  }
]`,
                statusCodes: [
                    { code: 200, description: 'Games found for the date' },
                    { code: 404, description: 'No games found for this date' }
                ]
            },
            {
                id: 'dates',
                method: 'GET',
                path: '/dates',
                title: 'Get All Release Dates',
                description: 'Retrieve a list of all unique release dates',
                responseExample: `[
  "2015",
  "2020",
  "2018",
  "2021"
]`,
                statusCodes: [
                    { code: 200, description: 'Successfully retrieved dates list' }
                ]
            },
            {
                id: 'addgame',
                method: 'POST',
                path: '/addGame',
                title: 'Add New Game',
                description: 'Add a new game to the database (requires authentication)',
                auth: true,
                parameters: [
                    { name: 'Authorization', type: 'string', required: true, description: 'Bearer token', location: 'header' },
                    { name: 'name', type: 'string', required: true, description: 'Game name', location: 'body' },
                    { name: 'rating', type: 'number', required: true, description: 'Game rating', location: 'body' },
                    { name: 'summary', type: 'string', required: true, description: 'Game summary', location: 'body' },
                    { name: 'genres', type: 'array', required: true, description: 'Array of genres', location: 'body' },
                    { name: 'cover', type: 'string', required: true, description: 'Cover image URL', location: 'body' },
                    { name: 'release_date', type: 'string', required: true, description: 'Release date', location: 'body' }
                ],
                requestExample: `{
  "name": "New Game",
  "rating": 85,
  "summary": "An amazing new game...",
  "genres": ["Action", "Adventure"],
  "cover": "https://example.com/cover.jpg",
  "release_date": "2024"
}`,
                responseExample: `{
  "id": 10,
  "name": "New Game",
  "rating": 85,
  "summary": "An amazing new game...",
  "genres": ["Action", "Adventure"],
  "cover": "https://example.com/cover.jpg",
  "release_date": "2024"
}`,
                statusCodes: [
                    { code: 200, description: 'Game added successfully' },
                    { code: 401, description: 'Unauthorized - invalid token' },
                    { code: 409, description: 'Game already exists' }
                ]
            },
            {
                id: 'updategame',
                method: 'PATCH',
                path: '/updateGame',
                title: 'Update Game',
                description: 'Update an existing game in the database (requires authentication)',
                auth: true,
                parameters: [
                    { name: 'Authorization', type: 'string', required: true, description: 'Bearer token', location: 'header' },
                    { name: 'name', type: 'string', required: true, description: 'Game name (identifier)', location: 'body' },
                    { name: 'rating', type: 'number', required: false, description: 'Updated game rating', location: 'body' },
                    { name: 'summary', type: 'string', required: false, description: 'Updated game summary', location: 'body' },
                    { name: 'genres', type: 'array', required: false, description: 'Updated array of genres', location: 'body' },
                    { name: 'cover', type: 'string', required: false, description: 'Updated cover image URL', location: 'body' },
                    { name: 'release_date', type: 'string', required: false, description: 'Updated release date', location: 'body' }
                ],
                requestExample: `{
  "name": "The Witcher 3",
  "rating": 95,
  "summary": "An updated epic RPG adventure...",
  "genres": ["RPG", "Action", "Adventure"]
}`,
                responseExample: `{
  "success": "Updated by success",
  "game": {
    "id": 1,
    "name": "The Witcher 3",
    "rating": 955,
    "summary": "An updated epic RPG adventure...",
    "genres": ["RPG", "Action", "Adventure"],
    "cover": "https://example.com/cover.jpg",
    "release_date": "2015"
  }
}`,
                statusCodes: [
                    { code: 200, description: 'Game updated successfully' },
                    { code: 401, description: 'Unauthorized - invalid token' },
                    { code: 404, description: 'Game not found' }
                ]
            },
            {
                id: 'chatbot',
                method: 'POST',
                path: '/chatbot',
                title: 'Game Chatbot',
                description: 'Chat with AI about games (requires authentication)',
                auth: true,
                parameters: [
                    { name: 'Authorization', type: 'string', required: true, description: 'Bearer token', location: 'header' },
                    { name: 'content', type: 'string', required: true, description: 'Message to send to chatbot', location: 'body' }
                ],
                requestExample: `{
  "content": "What's the best RPG game?"
}`,
                responseExample: `{
  "reply": "The Witcher 3 is widely considered one of the best RPG games with its immersive storytelling."
}`,
                statusCodes: [
                    { code: 200, description: 'Chatbot response generated' },
                    { code: 401, description: 'Unauthorized - invalid token' },
                    { code: 500, description: 'Internal server error' }
                ]
            }
        ];

        let selectedEndpoint = null;
        let activeTab = 'response';

        function getMethodClass(method) {
            return `method-${method.toLowerCase()}`;
        }

        function getStatusClass(code) {
            if (code >= 200 && code < 300) return 'status-200';
            if (code >= 400 && code < 500) return 'status-400';
            if (code >= 500) return 'status-500';
            return 'status-200';
        }

        function renderEndpointList() {
            const endpointList = document.getElementById('endpointList');
            endpointList.innerHTML = '';

            endpoints.forEach(endpoint => {
                const li = document.createElement('li');
                li.className = 'endpoint-item';

                const button = document.createElement('button');
                button.className = `endpoint-button ${selectedEndpoint === endpoint.id ? 'active' : ''}`;
                button.onclick = () => selectEndpoint(endpoint.id);

                button.innerHTML = `
                    <div class="method-badges">
                        <span class="method-badge ${getMethodClass(endpoint.method)}">${endpoint.method}</span>
                        ${endpoint.auth ? '<span class="auth-badge">AUTH</span>' : ''}
                    </div>
                    <div class="endpoint-path">${endpoint.path}</div>
                    <div class="endpoint-title">${endpoint.title}</div>
                `;

                li.appendChild(button);
                endpointList.appendChild(li);
            });
        }

        function selectEndpoint(endpointId) {
            selectedEndpoint = endpointId;
            activeTab = 'response';
            renderEndpointList();
            renderEndpointDetails();
        }

        function renderEndpointDetails() {
            const endpoint = endpoints.find(ep => ep.id === selectedEndpoint);
            if (!endpoint) return;

            const detailsContainer = document.getElementById('endpointDetails');
            
            let parametersHtml = '';
            if (endpoint.parameters && endpoint.parameters.length > 0) {
                parametersHtml = `
                    <div class="card">
                        <h3>Parameters</h3>
                        <div class="parameters">
                            ${endpoint.parameters.map(param => `
                                <div class="parameter">
                                    <div class="parameter-header">
                                        <span class="parameter-name">${param.name}</span>
                                        <span class="parameter-type">${param.type}</span>
                                        <span class="parameter-type">${param.location}</span>
                                        ${param.required ? '<span class="required-badge">Required</span>' : ''}
                                    </div>
                                    <p class="parameter-description">${param.description}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            }

            const hasRequest = endpoint.requestExample;
            
            detailsContainer.innerHTML = `
                <div class="endpoint-header">
                    <div class="method-badges">
                        <span class="method-badge ${getMethodClass(endpoint.method)}">${endpoint.method}</span>
                        <code style="background: #1f1f1f; padding: 0.25rem 0.75rem; border-radius: 0.25rem; color: #10b981; font-family: monospace;">${endpoint.path}</code>
                        ${endpoint.auth ? '<span class="auth-badge">Requires Authentication</span>' : ''}
                    </div>
                    <h1 class="endpoint-name">${endpoint.title}</h1>
                    <p class="endpoint-description">${endpoint.description}</p>
                </div>

                ${parametersHtml}

                <div class="card">
                    <div class="tabs">
                        <div class="tab-list">
                            ${hasRequest ? `<button class="tab-button ${activeTab === 'request' ? 'active' : ''}" onclick="switchTab('request')">Example Request</button>` : ''}
                            <button class="tab-button ${activeTab === 'response' ? 'active' : ''}" onclick="switchTab('response')">Example Response</button>
                        </div>
                        <div class="tab-content">
                            ${hasRequest ? `
                                <div class="${activeTab === 'request' ? '' : 'hidden'}" id="request-tab">
                                    <div class="code-header">
                                        <h4 class="code-title">Request</h4>
                                        <button class="copy-button" onclick="copyToClipboard(\`${endpoint.requestExample.replace(/`/g, '\\`')}\`)">
                                            <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                            </svg>
                                        </button>
                                    </div>
                                    <div class="code-block">
                                        <pre>${endpoint.requestExample}</pre>
                                    </div>
                                </div>
                            ` : ''}
                            <div class="${activeTab === 'response' ? '' : 'hidden'}" id="response-tab">
                                <div class="code-header">
                                    <h4 class="code-title">Response</h4>
                                    <button class="copy-button" onclick="copyToClipboard(\`${endpoint.responseExample.replace(/`/g, '\\`')}\`)">
                                        <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path>
                                        </svg>
                                    </button>
                                </div>
                                <div class="code-block">
                                    <pre>${endpoint.responseExample}</pre>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <h3>Response Codes</h3>
                    <div class="status-codes">
                        ${endpoint.statusCodes.map(status => `
                            <div class="status-code">
                                <span class="status-badge ${getStatusClass(status.code)}">${status.code}</span>
                                <span class="status-description">${status.description}</span>
                            </div>
                        `).join('')}
                    </div>
                </div>
            `;
        }

        function switchTab(tab) {
            activeTab = tab;
            renderEndpointDetails();
        }

        function copyToClipboard(text) {
            navigator.clipboard.writeText(text).then(() => {
                console.log('Copied to clipboard');
            });
        }

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            selectedEndpoint = endpoints[0].id;
            renderEndpointList();
            renderEndpointDetails();
        });