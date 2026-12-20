(function () {
    "use strict";

    var form = document.getElementById("trial-form");
    if (!form) {
        return;
    }

    var status = document.getElementById("trial-status");
    var submitButton = document.getElementById("trial-submit");
    var dateField = document.getElementById("trial-date-field");
    var dateSelect = document.getElementById("trial-date");
    var startedAt = Date.now();

    function selectedValue(name) {
        var checked = form.querySelector('input[name="' + name + '"]:checked');
        return checked ? checked.value : "";
    }

    function updateDateField() {
        var useLessonDate = selectedValue("dateMethod") === "稽古日から選ぶ";
        dateField.hidden = !useLessonDate;
        dateSelect.disabled = !useLessonDate;
        dateSelect.required = useLessonDate;
        if (!useLessonDate) {
            dateSelect.value = "";
        }
    }

    var methodInputs = form.querySelectorAll('input[name="dateMethod"]');
    for (var i = 0; i < methodInputs.length; i++) {
        methodInputs[i].addEventListener("change", updateDateField);
    }
    updateDateField();

    function showStatus(message, isSuccess) {
        status.textContent = message;
        status.className = "contact-status " + (isSuccess ? "is-success" : "is-error");
        status.hidden = false;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var endpoint = (form.dataset.endpoint || "").trim();
        if (!endpoint) {
            showStatus("現在、フォームの準備中です。", false);
            return;
        }

        var dateMethod = selectedValue("dateMethod");
        var payload = {
            name: form.elements.name.value,
            ageGroup: selectedValue("ageGroup"),
            phone: form.elements.phone.value,
            dateMethod: dateMethod,
            preferredDate: dateMethod === "稽古日から選ぶ" ? dateSelect.value : "",
            website: form.elements.website.value,
            startedAt: startedAt,
        };

        submitButton.disabled = true;
        submitButton.textContent = "送信中…";
        status.hidden = true;

        fetch(endpoint, {
            method: "POST",
            headers: {
                "Content-Type": "text/plain;charset=utf-8",
            },
            body: JSON.stringify(payload),
        })
            .then(function (response) {
                return response.json();
            })
            .then(function (result) {
                if (!result || !result.ok) {
                    throw new Error(result && result.message ? result.message : "送信できませんでした。時間をおいて、もう一度お試しください。");
                }

                form.reset();
                updateDateField();
                startedAt = Date.now();
                showStatus("送信しました。ありがとうございます。日程について、折り返しお電話でご連絡します。\nお申し込みいただいた希望日が、そのまま体験・見学の日になるとは限りませんので、ご了承ください。", true);
            })
            .catch(function (error) {
                showStatus(error && error.message ? error.message : "送信できませんでした。時間をおいて、もう一度お試しください。", false);
            })
            .finally(function () {
                submitButton.disabled = false;
                submitButton.textContent = "送信する";
            });
    });
})();
