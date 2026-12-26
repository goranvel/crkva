# Crkva

All rights not reserved I am tooooo lazy to reserve them. Goran Veletic

Use at your own risk something might blow up.

## Шта је овај пројекат

Црква (пројекат) је скуп скрипти (javascript/php) које сам направио током година. Многе од њих ћу изући из старих пројеката.

## За почетак

Прво морате копирати овај пројекат унутар вашег њебсајта

```bash
git clone git@github.com:goranvel/crkva.git
```

### Вријеме вечерње службе

Да бих користили јаваскрипт жа промјену времена вечерње

1. Ставите унутар `<head></head>` следећу линију

```html
<script src="crkva/vecernja.js"></script>
```

2. Гдје год хоћете да ставите врјеме службе ставите следеће

```html
<div class="vecernja"></div>
```