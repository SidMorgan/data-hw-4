// Дожидаемся полной загрузки DOM перед выполнением кода
$(document).ready(function () {
  // Обрабатываем событие отправки формы (нажатие кнопки "Отправить" формы "form")
  $("form").submit(function (event) {
    // Отменяем стандартное поведение формы (перезагрузку страницы)
    event.preventDefault();
    
    // Получаем значение из поля ввода IP и убираем лишние пробелы (jQuery)
    var ip = $("#ip").val().trim();
    // URL API Dadata для геолокации IP-адреса
    var url = "https://suggestions.dadata.ru/suggestions/api/4_1/rs/iplocate/address";
    // Токен дадаты
    var token = "324a735fccd928077d8da1c00f0d2e8ad3307ff3";

    // Проверяем, введён ли IP-адрес
    if (!ip) {
       // Если IP не введён, выводим сообщение об ошибке в блок #result
       $("#result").html("<p style='color: red;'>Пожалуйста, введите IP‑адрес.</p>");
       // Прерываем выполнение функции
       return;
    }

     // Отправляем AJAX-запрос к API Dadata
    $.ajax({
      type: "POST", // Используем метод POST (требуется для API)
      url: url, // URL API
      headers: {
        // Заголовок авторизации: передаём токен
        "Authorization": "Token " + token,
        // Указываем тип данных в теле запроса — JSON
        "Content-Type": "application/json"
      },
      data: JSON.stringify({ query: ip }),
      dataType: "json",
      encode: true,
    }).done(function (result) {
      console.log(result);
	  });

  });
});