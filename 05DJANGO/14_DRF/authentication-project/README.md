# Django Session Authentication + React CSRF Learning Project

This project teaches how Django session authentication, browser cookies, sessionid, and csrftoken work together in a React + Django application.

## Project Structure

```text
authentication-project/
├── backend/
│   ├── authentication_project/
│   ├── authapp/
│   └── manage.py
├── frontend/
│   ├── src/
│   └── package.json
└── README.md
```

## Backend Setup

```bash
cd backend
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Learning Flow

### Authentication Flow

```text
Browser -> React -> POST /login/
        -> Django authenticates user
        -> login(request, user)
        -> Django creates session in database
        -> Django sends sessionid cookie to browser
        -> Browser stores sessionid automatically
        -> Future requests include sessionid automatically
```

### CSRF Flow

```text
Browser requests /csrf/
Django sets csrftoken cookie
React reads csrftoken from document.cookie
React sends X-CSRFToken header with POST requests
Django validates the token
```

## Important Security Concepts

- HttpOnly: prevents JavaScript from reading cookies, helping reduce XSS risk.
- Secure: ensures cookies are only sent over HTTPS.
- SameSite: controls whether cookies are sent cross-site.
- CSRF: protects state-changing requests from forged requests.
- Session Hijacking: stealing a session cookie to impersonate a user.
- Session Fixation: an attacker sets a victim's session ID and later uses it.

## Developer Tools Learning

1. Open Chrome DevTools.
2. Go to Application tab.
3. Open Cookies -> http://localhost:8000.
4. Inspect sessionid and csrftoken.
5. Open Network tab.
6. Click a request and inspect Headers -> Request Headers and Response Headers.
