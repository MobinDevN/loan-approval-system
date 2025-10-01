$(document).ready(function(){
    $("#submitBtn").click(function(){
        let valid = true;
        let data = {
            gender: $("#gender").val(),
            marital: $("#marital").val(),
            dependents: $("#dependents").val(),
            education: $("#education").val(),
            employment: $("#employment").val(),
            applicantIncome: $("#applicantIncome").val(),
            coapplicantIncome: $("#coapplicantIncome").val(),
            loanAmount: $("#loanAmount").val(),
            loanTerm: $("#loanTerm").val(),
            creditHistory: $("#creditHistory").val(),
            propertyArea: $("#propertyArea").val()
        };
        $.each(data, function(key, value){
            $("#error-" + key).text("");
            if(value === "" || value === null){
                $("#error-" + key).text("لطفا این فیلد را پر کنید");
                valid = false;
            }
        });
        if(!valid) return;
        $.ajax({
            url: "http://127.0.0.1:81/loan",
            method: "POST", 
            contentType: "application/json",
            data: JSON.stringify(data),
            success: function(result){
                $("#loanForm").hide();
                $("#result").show();
                if(result.approved == 1){
                    $("#resultText").text("وام داده می‌شود ✅");
                    $("#resultDesc").text("نتیجه با توجه به اطلاعات وارد شده توسط مدل با دقت بالای 80 درصد بررسی شده است.");
                } else {
                    $("#resultText").text("وام داده نمی‌شود ❌");
                    $("#resultDesc").text("نتیجه با توجه به اطلاعات وارد شده توسط مدل بررسی شده است.");
                }
            },
            error: function(err){
                alert("خطا در ارتباط با سرور: " + err.statusText);
            }
        });
    });
    $("#back").click(function(){
        $("#loanForm").show();
        $("#result").hide();
    });
});