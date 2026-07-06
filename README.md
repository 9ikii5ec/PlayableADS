# Playable Ads — Hero Path

Интерактивная playable-реклама для мобильных игр. Игрок перемещается по 3D-сцене, собирая путь к врагам и сундукам, взаимодействует с ними (бой/открытие сундука), после чего появляется CTA-кнопка «Install Full Game».

---

## Движок и почему

**Unity** (Luna SDK 7.2.0 для экспорта в HTML5/WebGL).

- **Luna SDK** — позволяет собрать Unity-проект в HTML5-игру, запускаемую прямо в ленте соцсетей (Facebook Instant Games). Полная поддержка Mecanim-анимаций через WASM.
- **DOTween** — анимации появления/исчезновения шагов пути (каскадный fade-in/out), punch-scale для кнопок UI.
- **TextMeshPro** — рендеринг текста HP, UI-элементов.
- **Odinspector** — визуальные кнопки в инспекторе для тестирования (PlayAnim, PlaySound).

---

## Структура проекта

```
Assets/_PlayableADS/
├── Scripts/
│   ├── Entity.cs            # Базовый класс (HP, VFX, звук)
│   ├── Player.cs            # Движение (MoveTowards), взаимодействие (OverlapSphere), canInteraction
│   ├── Enemy.cs             # Боевая система, Die-анимация
│   ├── Chest.cs             # Открытие сундука
│   ├── InterestObj.cs       # Hover/click по raycast, управление путём
│   ├── BezierPathDrawer.cs  # Строит линейный путь между knot'ами, спавнит префабы шагов
│   ├── CtaObject.cs         # CTA-кнопка (Install Full Game)
│   ├── MainUI.cs            # Панели UI, анимации кнопок
│   ├── FishAnimations.cs    # Анимации рыбок (декор)
│   └── WayPoinChanger.cs    # Смена waypoints
├── Prefabs/
│   ├── Step.prefab          # Префаб шага на пути
│   ├── Enemy.prefab         # Префаб врага (Goblin)
│   └── Chest.prefab         # Префаб сундука
└── Scenes/
    └── MainScene.unity
```

---

## Сборка и запуск локально

### Требования
- **Unity 2021.3+** (Luna совместима с 2020.3–2022.3)
- **Luna SDK** — установить через Package Manager или Luna Hub
- **DOTween** — установить через Asset Store или Luna Hub

### Запуск в Unity Editor
1. Клонируйте репозиторий
2. Откройте проект в Unity Hub (Install this version → выбрать нужную)
3. Откройте сцену `Assets/_PlayableADS/Scenes/MainScene.unity`
4. Нажмите **Play**

### Сборка через Luna
1. **Window → Luna → Build Settings**
2. Убедитесь, что сцена `MainScene` добавлена в список сцен
3. Нажмите **Build**
4. Результат будет в папке `LunaTemp/` (HTML + WASM)

### Развёртывание
- Собранный HTML-файл можно открыть в браузере (localhost)
- Или загрузить на хостинг для Facebook Instant Games

---

## Оптимизации по размеру

### Luna SDK
- **Minification** включена — уменьшение размера JS-кода
- **Shader Variant Optimization** — экспорт только нужных вариантов шейдеров
- **Graphics Constraint: 24 MB** — ограничение размера графических ресурсов
- **Anti-Aliasing отключён** — экономия GPU и размера
- **Realtime Shadows отключены** — нет теней в playable-версии

### Модули Unity (исключены из сборки)
- Physics2D — не используется
- Particle System — заменён на простые VFX-анимации
- Timeline — не поддерживается Luna

### Скрипты
- Legacy `Input` API вместо Input System — совместимость с Luna WASM-компилятором
- `FindObjectOfType` вместо `FindFirstObjectByType` — совместимость со старыми версиями Unity
- Все неиспользуемые системные типы исключены из сборки ( hundreds of unused classes stripped)

### Ассеты
- TMP шрифты переключены на **Static** atlas (Luna не поддерживает Dynamic atlas)
- Исключены из экспорта: Editor-скрипты, рекламные SDK (AdMob, IronSource, etc.), Facebook SDK, Odin Inspector runtime

---

## Что улучшил бы при наличии дополнительного времени

### Геймплей
- **TurnPoint система** — промежуточные точки-повороты перед каждым объектом для более естественной навигации
- **Последовательное прохождение** — сначала все враги, потом сундук (или наоборот по выбору игрока)
- **Анимация атаки врага** — сейчас враг только умирает, нет feedback-а от врага
- **Больше типов врагов** — разные модели, анимации, механики боя

### Визуал
- **Particle-эффекты для шагов** — следы, dust при ходьбе
- **Camera shake** при ударах
- **Post-processing** — bloom, vignette для привлекательности
- **Progressive disclosure** — постепенное появление элементов сцены по мере продвижения

### Техническое
- **Object Pooling** для шагов пути — вместо Instantiate/Destroy
- **Addressables** для загрузки ресурсов по требованию
- **Analytics** — трекинг событий (click, interaction, install) для оптимизации конверсии
- **A/B тестирование** — несколько вариантов сцены для тестирования конверсии
- **Адаптивная сложность** — баланс HP врагов в зависимости от прогресса игрока
- **Локализация** — поддержка multiple languages для CTA и UI
