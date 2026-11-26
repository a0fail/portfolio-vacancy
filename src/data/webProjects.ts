import { profkomProcess } from './projectProcesses';
export const profkom = {
  workflow: profkomProcess,
  "title": "Редизайн Профкома ВМК МГУ",
  "description": "Айдентика и\u00A0оформление сообщества ВКонтакте: логотип, обложка и\u00A0мерч.",
  "comparisons": [
    {
      "id": "community",
      "title": "Сообщество до и\u00A0после редизайна",
      "hideTitle": true,
      "aspect": "1832 / 1518",
      "before": {
        "id": "before",
        "src": "assets/web-design/profkom-redesign/before.png",
        "alt": "Страница сообщества до\u00A0редизайна",
        "caption": "Страница сообщества до\u00A0редизайна"
      },
      "after": {
        "id": "after",
        "src": "assets/web-design/profkom-redesign/after.webp",
        "alt": "Страница сообщества после редизайна",
        "caption": "Страница сообщества после редизайна"
      }
    },
    {
      "id": "logo",
      "title": "Логотип до и\u00A0после",
      "hideTitle": true,
      "aspect": "1 / 1",
      "before": {
        "id": "logo_old",
        "src": "assets/web-design/profkom-redesign/logo_old.png",
        "alt": "Старый логотип Профкома ВМК",
        "caption": "Старый логотип Профкома ВМК"
      },
      "after": {
        "id": "logo_new",
        "src": "assets/web-design/profkom-redesign/logo_new.webp",
        "alt": "Новый логотип Профкома ВМК",
        "caption": "Новый логотип Профкома ВМК"
      }
    }
  ],
  "images": [
    {
      "id": "logo_tshirt_new",
      "width": 1504, "height": 1210,
      "background": false,
      "src": "assets/web-design/profkom-redesign/logo_tshirt_new.png",
      "alt": "Новый логотип для внутреннего мерча Профкома",
      "caption": "Новый логотип для внутреннего мерча Профкома"
    }
  ]
};
export const initiation = {
  "title": "Посвящение в\u00A0студенты ВМК МГУ",
  "description": "Обложка и\u00A0аватар сообщества в\u00A0едином визуальном стиле.",
  "images": [
    {
      "id": "head",
      "src": "assets/web-design/initiation/head.webp",
      "alt": "Шапка сообщества Посвящения",
      "caption": "Шапка сообщества Посвящения"
    },
    {
      "id": "ava",
      "src": "assets/web-design/initiation/ava.png",
      "alt": "Аватарка сообщества Посвящения",
      "caption": "Аватарка сообщества Посвящения"
    }
  ]
};
