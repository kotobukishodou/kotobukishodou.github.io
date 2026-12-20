(function () {
    "use strict";

    var form = document.getElementById("trial-form");
    if (!form) {
        return;
    }

    var status = document.getElementById("trial-status");
    var submitButton = document.getElementById("trial-submit");
    var callbackBox = document.getElementById("trial-callback");
    var dateBoxes = form.querySelectorAll('input[name="preferredDates"]');
    var startedAt = Date.now();

    function selectedValue(name) {
        var checked = form.querySelector('input[name="' + name + '"]:checked');
        return checked ? checked.value : "";
    }

    function selectedDates() {
        var values = [];
        for (var i = 0; i < dateBoxes.length; i++) {
            if (dateBoxes[i].checked) {
                values.push(dateBoxes[i].value);
            }
        }
        return values;
    }

    // 「折り返し電話で決める」と希望日はどちらか一方だけにする
    callbackBox.addEventListener("change", function () {
        if (callbackBox.checked) {
            for (var i = 0; i < dateBoxes.length; i++) {
                dateBoxes[i].checked = false;
            }
        }
    });
    for (var j = 0; j < dateBoxes.length; j++) {
        dateBoxes[j].addEventListener("change", function () {
            if (this.checked) {
                callbackBox.checked = false;
            }
        });
    }

    function showStatus(message, isSuccess) {
        status.textContent = message;
        status.className = "contact-status " + (isSuccess ? "is-success" : "is-error");
        status.hidden = false;
    }

    form.addEventListener("submit", function (event) {
        event.preventDefault();

        var dates = selectedDates();
        var useCallback = callbackBox.checked;
        if (!useCallback && dates.length === 0) {
            showStatus("希望日を選ぶか、「折り返し電話で決める」を選んでください。", false);
            return;
        }

        var endpoint = (form.dataset.endpoint || "").trim();
        if (!endpoint) {
            showStatus("現在、フォームの準備中です。", false);
            return;
        }

        var payload = {
            name: form.elements.name.value,
            ageGroup: selectedValue("ageGroup"),
            phone: form.elements.phone.value,
            dateMethod: useCallback ? "折り返し電話で決める" : "稽古日から選ぶ",
            preferredDates: useCallback ? [] : dates,
            note: form.elements.note.value,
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
