# Tic-Tac-Toe

A two-player tic-tac-toe game backed by a Django game-state API.

## Overview

Game state (grid, current turn, win/draw status) lives in a module-level dict in `views.py`. Two separate HTML pages — `x.html` and `o.html` — poll the shared `/game_api/` endpoint so two players can play from different browser tabs. Win detection checks all 8 lines (3 rows, 3 columns, 2 diagonals). State resets on server restart.

## Requirements

- Python 3.10+
- Django 5.0

## Project Structure

```
tic-tac-toe/
├── manage.py
├── requirements.txt
├── .gitignore
├── README.md
├── django_project/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   └── wsgi.py
└── tictactoe/
    ├── __init__.py
    ├── admin.py
    ├── apps.py
    ├── models.py
    ├── views.py            # In-memory game state + win detection
    ├── urls.py
    ├── tests.py
    ├── migrations/
    │   └── __init__.py
    ├── static/
    │   └── tictactoe/
    │       └── game.js     # Shared client-side polling logic
    └── templates/
        └── tictactoe/
            ├── x.html      # Player X page
            └── o.html      # Player O page
```

## Usage

```bash
pip3 install -r requirements.txt
python3 manage.py runserver
```

Open `http://127.0.0.1:8000/x.html` in one browser tab and `http://127.0.0.1:8000/o.html` in another.

## Key Files

| File | What it does |
|------|--------------|
| `manage.py` | Django project entry point |
| `django_project/urls.py` | Root URL routing |
| `tictactoe/views.py` | Holds the in-memory game state dict and win-detection logic |
| `tictactoe/static/tictactoe/game.js` | Client-side polling and board rendering (shared by both players) |
| `tictactoe/templates/tictactoe/x.html` | Player X's game page |
| `tictactoe/templates/tictactoe/o.html` | Player O's game page |

## Author

Biswajeet Sahoo

## License

MIT License
