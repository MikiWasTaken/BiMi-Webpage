const emailDomains = ["@gmail.com", "@yahoo.com", "@hotmail.com", "@aol.com"];

const active = [false, false, false, false];
let valid = [false, false, false, false];
var savedPageSwitch = 0;

function switchFields()
{
    if (pageSwitch === 0)
    {
        $("#inputBox2, #inputBox4").hide();
        $("#confirmButton").val("Log in");
        $("#logInSwitch").text("Don't have an account? Click here to sign up!");
        $("#formTitle").text("Log in");
        pageSwitch = 1;
        setCookie('pageSwitch', 0, 7);
    }
    else
    {
        $("#inputBox2, #inputBox4").show();
        $("#confirmButton").val("Create account");
        $("#logInSwitch").text("Already have an account? Click here to log in!");
        $("#formTitle").text("Sign up");
        pageSwitch = 0;
        setCookie('pageSwitch', 1, 7);
    }
}

function invalidateField(index, errorMessage)
{
    $("#field" + index).css("border", "1px solid #D62839");
    $("#icon" + index).css("color", "#D62839").css("border-right", "1px solid #D62839");
    $("#inputError" + index).html(errorMessage);

    if ($("#inputError" + index).hasClass("hide"))
        $("#inputError" + index).removeClass("hide");

    $("#inputError" + index).addClass("show");
    active[index] = true;

    if ($("#field" + index).val() !== "")
        $("#span" + index).css("transform", "translateX(130px) translateY(-7px)");
}

function emailCheck()
{
    const emailFieldValue = $("#field1").val();
    for (let i = 0; i < emailDomains.length; i++)
    {
        if (emailFieldValue.includes(emailDomains[i]))
            return true;
    }
    return false;
}

function createAccountButton()
{   
    valid = Array(4).fill(true);

    for (let i = 0; i < 4; i++)
    {
        if ($("#field" + i).val() === "")
        {
            valid[i] = false;
            invalidateField(i, "You must fill this field");
        }
    }

    const usernameFieldValue = $("#field1").val();
    if (usernameFieldValue !== "")
    {
        if (usernameFieldValue.length < 4)
        {
            invalidateField(0, "Username too short");
            valid[0] = false;
        }
    }

    const passwordFieldValue = $("#field3").val();
    if (passwordFieldValue !== "")
    {
        if (passwordFieldValue.length < 4)
        {
            invalidateField(2, "Password too short");
            valid[2] = false;
        }
        if(pageSwitch === 0)
        {
            const confirmPasswordFieldValue = $("#confirmPasswordField").val();
            if (confirmPasswordFieldValue !== "")
            {
                if (passwordFieldValue !== confirmPasswordFieldValue)
                {
                    invalidateField(2, "Passwords don't match");
                    invalidateField(3, "Passwords don't match");
                    valid[2] = false;
                    valid[3] = false;
                }
            }
    }
    }

    const emailFieldValue = $("#field1").val();
    if (emailFieldValue !== "")
    {
        if (!emailCheck())
        {
            invalidateField(1, "Email domain not found");
            valid[1] = false;
        }
    }

    if(pageSwitch === 0)
    {
        if(valid.every(value => typeof value === "boolean" && value))
            window.open("index.html");
    }

    if(pageSwitch === 1)
    {
        if(valid[0] && valid[2])
            window.open("index.html");
    }

}

function inputChange(index)
{
    $("#field" + index).css("border", "1px solid #EFC3F5");
    $("#icon" + index).css("color", "#EFC3F5").css("border-right", "1px solid #EFC3F5");

    if (active[index])
    {
        const myElement = $("#inputError" + index);

        myElement.removeClass("show").addClass("hide");
        active[index] = false;

        if ($("#field" + index).val() !== "")
            $("#span" + index).css("transform", "translateX(-25px) translateY(-7px)");
    }
}


function refreshInputs()
{
    for(let index = 0; index < 4; index++)
    {
        if($("#field" + index).val() === "")
        {
            active[index] = true;
            inputChange(index);
        }
    }
}

function setCookie(name, value, days) 
{
    const expires = new Date();
    expires.setTime(expires.getTime() + days * 24 * 60 * 60 * 1000);
    const cookieValue = `${name}=${value};expires=${expires.toUTCString()};path=/`;
    $(document).cookie(cookieValue);
  }
  
  function getCookie(name) 
  {
    const cookieName = `${name}=`;
    const cookies = document.cookie.split(';');
    for (let i = 0; i < cookies.length; i++) {
      let cookie = cookies[i];
      while (cookie.charAt(0) === ' ') {
        cookie = cookie.substring(1);
      }
      if (cookie.indexOf(cookieName) === 0) {
        return cookie.substring(cookieName.length, cookie.length);
      }
    }
    return null;
  }
  

$(document).ready(function()
{
$("form").attr("novalidate", "true");
    savedPageSwitch = getCookie('pageSwitch');
    pageSwitch = parseInt(savedPageSwitch);
    switchFields(pageSwitch);
});

