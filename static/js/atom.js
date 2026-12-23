/*
    Руская православная элементарная система единства периодичности электроатомов Вселенной.
    (с) 1997, Рыбников Юрий Степанович.

    Автор программы: (с) 2014, Добуланс Андрей <rellder@outlook.com>
    Версия программы: 1.1
		cracked by (c) baco
*/

// Globals

var N = 0,C = 0,RUS = 0,SPACE = 10,CANVAS = document.getElementById('display'),SCALE = 1.0,SCALE_STEP = 0.8, MIN_H = 300;

function showAtom(t,hash) {

    if (hash) {
				if(!$('#show_atom').hasClass('on')){
					$('#show_atom').slideUp('slow').addClass('on');
				}
       var nn, ii, hash = String(hash).split(';'), ofs = $(CANVAS).offset(), inf = $('#show_atom .info');
			 if(inf.length==0){
				 $('#show_atom').append('<div class="info"></div>');
				 inf = $('#show_atom .info');
			 }else{
				 inf.html('');
			 }
			 $(t).find('div').each(function(){
				 $(inf).append($(this).clone());
			 });
			 CANVAS.height = MIN_H;
			 CANVAS.width = MIN_H;
				$("html, body").animate({scrollTop:ofs['top']},"slow")
        if (hash.length == 2) {

            N = parseInt(hash[0]); // period
            C = parseInt(hash[1]); // nomer

        } else {

            RUS = parseInt(hash[0]); // po RUS

        }

    }

    window.onhashchange = function () {

        window.location.reload();

    }

// Button events

    document.getElementById('p').addEventListener('click', function() {

        SCALE /= SCALE_STEP;
        CANVAS.height = MIN_H * SCALE;
        resize();

    }, false);

    document.getElementById('m').addEventListener('click', function() {

        SCALE *= SCALE_STEP;
        CANVAS.height = MIN_H * SCALE;
				resize();

    }, false);

// Resize event

    function resize() {
        ATOM.radius = (CANVAS.height / 2) - SPACE;
        CANVAS.width = CANVAS.height;
        ATOM.draw();

    }

    window.addEventListener('resize', function(evt) {

        resize();

    });

// Atom

    var ATOM = new Atom({
        canvas: CANVAS,
        index: [N, C],
        rus: RUS,
        radius: CANVAS.height / 2,
        space: SPACE
    });

    ATOM.draw();

}