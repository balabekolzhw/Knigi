## Файлдар құрылымы

```
room-booking/
├── data/
│   └── data.js              # rooms, bookings массивтері
├── utils/
│   ├── timeUtils.js         # toMinutes, intervalsOverlap
│   ├── roomUtils.js         # searchRooms, filterByCapacity
│   └── validation.js        # validateBooking
├── services/
│   └── bookingService.js    # isRoomAvailable, createBooking, cancelBooking, findAvailableRooms
├── main.js                  # іске қосу және тесттер
├── architecture.md
├── README.md
└── package.json             
```

## Модульдердің міндеттері

| `data.js` - Бастапқы деректер ғана. Логикасы жоқ. 
| `timeUtils.js` - Уақытты минутқа айналдыру және аралықтардың қабаттасуын есептеу (таза функциялар). 
| `roomUtils.js` - Аудиторияларды іздеу және сүзгілеу. Брондаудан тәуелсіз. 
| `validation.js` - Брондау деректерінің форматын тексеру (id, аты, күн, уақыт). 
| `bookingService.js` - Бизнес-ереже: қолжетімділік және брондау жасау/жою. 
| `main.js` - Деректерді функцияларға беру және нәтижені `console.log` арқылы шығару. 

## Тәуелділік сызбасы

```
main.js ──► data.js
   │
   ├──────► roomUtils.js
   │
   └──────► bookingService.js ──► timeUtils.js
                  │
                  ├────────────► validation.js ──► timeUtils.js
                  │
                  └────────────► roomUtils.js
```


## createBooking алгоритмінің блок-схемасы

```
КІРІС: rooms, bookings, candidate
   │
   ▼
[1] candidate форматы дұрыс па? (validateBooking) ── жоқ ──► ҚАТЕ: формат
   │ иә
   ▼
[2] roomId rooms ішінде бар ма? ──────────────────── жоқ ──► ҚАТЕ: аудитория табылмады
   │ иә
   ▼
[3] startTime < endTime ме? ──────────────────────── жоқ ──► ҚАТЕ: уақыт аралығы дұрыс емес
   │ иә
   ▼
[4] id бірегей бе? ───────────────────────────────── жоқ ──► ҚАТЕ: id қайталанды
   │ иә
   ▼
[5] isRoomAvailable(bookings, candidate)? ────────── жоқ ──► ҚАТЕ: уақыт қабаттасады
   │ иә
   ▼
НӘТИЖЕ: { success: true, bookings: [...bookings, candidate], error: null }

Кез келген ҚАТЕ → { success: false, bookings (бастапқы), error }
```

## Қабылданған шешімдер

**Қабаттасу формуласы:** `startA < endB && startB < endA`. Жартылай ашық `[start, end)` аралығы шеттері сәйкес келгенде (11:30 = 11:30) қабаттасу болмайтынын қамтамасыз етеді.
**Уақытты минутқа айналдыру:** сандық салыстыру жолдық салыстырудан сенімдірек.
**Деректердің өзгермеуі:** `createBooking` жаңа массив қайтарады (`[...bookings, ...]`), қате болса бастапқы массивті қайтарады.
**`createBooking` → `isRoomAvailable`:** қабаттасу алгоритмі бір жерде ғана жазылған, қайталанбайды.
**Байланыс:** брондауда тек `roomId` сақталады, аудитория объектісі көшірілмейді.
**`console.log` тек `main.js` ішінде:** логика тестілеуге ыңғайлы және қайта қолданылады.
