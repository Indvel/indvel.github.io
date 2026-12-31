var json = [];
var idx = -1;
var cardSprite = null;
let canvas2 = document.querySelector('#cardCanvas');
let ctx2 = canvas2.getContext('2d');
var cardFrame = null;

$(document).ready(function() {
    getJson("https://fco.vod.nexoncdn.co.kr/jade_assets/card_colors/card_colors.json");
});

async function getJson(url) {
    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        json = await response.json();

    } catch(error) {
        console.error('Error fetching JSON:', error);
    }
}

function getList(data) {
    var list = document.querySelector('#player-list');
    list.innerHTML = "";
    $('#player-list').css({display: 'block'});
    data.forEach(function(e, i) {
        var li = document.createElement("li");
        li.setAttribute("class", "list");
        li.setAttribute("idx", i);
        li.setAttribute("end", e.imgName.split("_STATIC")[1]);
        if(e.imgName != null) {
            li.innerHTML = '<td><b>' + e.imgName.split("_STATIC")[0] + '</b></td>';
        }
        li.onclick = function(e) {
            idx = json.findIndex(e => e.imgName == this.innerHTML.split("<b>")[1].split("</b>")[0] + "_STATIC" + this.getAttribute("end"));
            $('#player-list').css({display: 'none'});
            var cardImg = document.createElement("img");
            cardImg.src = "https://fco.vod.nexoncdn.co.kr/jade_assets/content/player/loop/" + json[idx].imgName.replace("_STATIC", "_LOOP") + ".png";
            cancelAnimationFrame(cardFrame);
            updateCardSpriteData(cardImg, 1, 256, 256, 0, 0, 45, 7, 7);
            animateCard();
            $('.info-text').text(json[idx].imgName.replace("_STATIC", "_LOOP"));
        }
        list.appendChild(li);
    });
}

function checkEnter() {
    if(event.keyCode == 13) {
        searchSeason();
    }
}

function searchSeason() {
    if($('#inputTxt').val().length != 0) {
        var text = $('#inputTxt').val();
        var filter = json.filter((v) => {
            if(v.imgName != null) {
                if(v.imgName.indexOf(text.toUpperCase()) != -1 && !v.class.endsWith("_S")) {
                    return true;
                }
            }
            return false;
        });
        getList(filter);
    } else {
        var list = document.querySelector('#player-list');
        list.innerHTML = "";
        $('#player-list').css({display: 'none'});
        $('.info-text').text("");
    }
}

function animateCard() {
    if(cardSprite != null) {
        ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
        cardSprite.draw(ctx2);
        cardSprite.update();
        cardFrame = requestAnimationFrame(animateCard);
    }
}

function updateCardSpriteData(img, scale, spW, spH, spX, spY, maxFr, dX, dY) {
    if(cardSprite != null) {
        cardSprite.image = img;
        cardSprite.scale = scale;
        cardSprite.spriteWidth = spW;
        cardSprite.spriteHeight = spH;
        cardSprite.x = spX;
        cardSprite.y = spY;
        cardSprite.maxFrame = maxFr;
        cardSprite.mX = dX;
        cardSprite.mY = dY;
    } else {
        cardSprite = new Sprites(canvas2.width, canvas2.height, img, scale, spW, spH, spX, spY, maxFr, dX, dY);
    }
}

$('#type-select').on('change', function() {
    sel = $('#type-select option:selected').val();
    if(sel == "data1") {
        getJson("https://fco.vod.nexoncdn.co.kr/jade_assets/card_colors/card_colors.json");
    } else if(sel == "data2") {
        json = [...cardColors];
    }
});

function downloadSprite() {
    if(idx != -1) {
        window.open("https://fco.vod.nexoncdn.co.kr/jade_assets/content/player/loop/" + json[idx].imgName.replace("_STATIC", "_LOOP") + ".png", '_blank');
    }
}