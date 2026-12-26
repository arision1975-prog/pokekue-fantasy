const ENEMIES = [
  {
    "id": "enemy_001",
    "name": "スライム",
    "attribute": "水",
    "image": "images/enemies/slime.png",
    "maxHp": 25,
    "maxMp": 0,
    "atk": 10,
    "def": 5,
    "spd": 6,
    "exp": 3,
    "gold": 2,
    "aiLevel": 1,
    "actions": [
      {
        "skillId": "attack",
        "mp": 0,
        "weight": 100
      }
    ],
    "ai": 0,
    "hp": 0,
    "mp": 0,
    "attr": "無"
  },
  {
    "id": "enemy_002",
    "name": "セイレーン",
    "attribute": "草",
    "image": "images/enemies/goblin.png",
    "maxHp": 48,
    "maxMp": 6,
    "atk": 18,
    "def": 10,
    "spd": 9,
    "exp": 12,
    "gold": 8,
    "aiLevel": 1,
    "actions": [
      {
        "skillId": "attack",
        "mp": 0,
        "weight": 70
      },
      {
        "skillId": "power_slash",
        "mp": 3,
        "weight": 30
      }
    ],
    "ai": 0,
    "hp": 0,
    "mp": 0,
    "attr": "無"
  },
  {
    "id": "enemy_003",
    "name": "ドラゴン",
    "attribute": "火",
    "image": "images/enemies/oni_warrior.png",
    "maxHp": 120,
    "maxMp": 15,
    "atk": 35,
    "def": 22,
    "spd": 14,
    "exp": 45,
    "gold": 30,
    "aiLevel": 2,
    "actions": [
      {
        "skillId": "attack",
        "mp": 0,
        "weight": 60
      },
      {
        "skillId": "fire_slash",
        "mp": 5,
        "weight": 20
      },
      {
        "skillId": "critical",
        "mp": 0,
        "weight": 20
      }
    ],
    "ai": 0,
    "hp": 0,
    "mp": 0,
    "attr": "無"
  },
  {
    "id": "enemy_004",
    "name": "ゴブリン",
    "attr": "無",
    "ai": 0,
    "hp": 0,
    "mp": 0,
    "atk": 0,
    "def": 0,
    "spd": 0,
    "exp": 0,
    "gold": 0,
    "image": "",
    "actions": [
      {
        "skill": "attack",
        "mp": 0,
        "weight": 100
      }
    ]
  },
  {
    "id": "enemy_005",
    "name": "enemy_005",
    "attr": "無",
    "ai": 0,
    "hp": 0,
    "mp": 0,
    "atk": 0,
    "def": 0,
    "spd": 0,
    "exp": 0,
    "gold": 0,
    "image": "",
    "actions": [
      {
        "skill": "attack",
        "mp": 0,
        "weight": 100
      }
    ]
  }
];
