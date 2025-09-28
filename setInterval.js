'use strict';
function getTimeUntilEndOfYear() {
            const now = new Date();
            const endOfYear = new Date(now.getFullYear(), 11, 31, 23, 59, 59, 999);

            let years = endOfYear.getFullYear() - now.getFullYear();
            let months = endOfYear.getMonth() - now.getMonth();
            let days = endOfYear.getDate() - now.getDate();
            let hours = endOfYear.getHours() - now.getHours();
            let minutes = endOfYear.getMinutes() - now.getMinutes();
            let seconds = endOfYear.getSeconds() - now.getSeconds();

            if (seconds < 0) {
                seconds += 60;
                minutes--;
            }
            if (minutes < 0) {
                minutes += 60;
                hours--;
            }
            if (hours < 0) {
                hours += 24;
                days--;
            }
            if (days < 0) {
                const prevMonth = (now.getMonth() - 1 + 12) % 12;
                const yearForPrevMonth = prevMonth === 11 ? now.getFullYear() - 1 : now.getFullYear();
                days += new Date(yearForPrevMonth, prevMonth + 1, 0).getDate();
                months--;
            }
            if (months < 0) {
                months += 12;
                years--;
            }

            // Форматируем строку с учетом правильных падежей (опционально)
            return `${months} месяцев, ${days} дней, ${hours} часов, ${minutes} минут, ${seconds} секунд`;
        }

        function updateTimer() {
            const timerElement = document.getElementById('timer');
            timerElement.textContent = getTimeUntilEndOfYear();
        }

        // Обновляем таймер каждую секунду
        updateTimer(); // сразу при загрузке
        setInterval(updateTimer, 1000);
