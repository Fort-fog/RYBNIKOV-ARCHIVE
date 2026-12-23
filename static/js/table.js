/*
    Руская православная элементарная система единства периодичности электроатомов Вселенной.
    (с) 1997, Рыбников Юрий Степанович.

    Автор программы: (с) 2014, Добуланс Андрей <rellder@outlook.com>
    Версия программы: 1.1
*/

(function () {

    var table = document.getElementById('index');
    var html = '';

    // risujem linejku po gorizontali

    html += '<div class="row">';

    for (var i = -1; i < 129; i++) {

        if (i == 8) continue; // iskljucajem 8 kolonku
        html += '<div class="header ' + (i==-1?'conor':'vert') + '">' + (i >= 0 ? i : 'N') + '</div>';

    };

    html += '</div>';

    // risujem tablicu

    var atom, n, r, xx;

    for (var y = 0; y < 8; y++) {

        html += '<div class="row num' + y + '">';
        n = Math.pow(2, y);

        for (var x = -1; x < n; x++) {

            if (x == -1) {

                // risujem lenejku po vertikali
                html += '<div class="header gor">' + y + '</div>';

            } else {

                // jacejki atomov

                r = x + n;
                xx = x > 7 ? x + 1 : x; // pereskakivajem 8 stolbik

                html += '<div class="element x' + xx + ' y' + y + '" onclick="showAtom(this,' + r + ');"><div class="r">РУС ' + r + '</div><div class="e">' + (DATABASE[xx + ';' + n].element || '') + '</div><div class="name">' + (DATABASE[xx + ';' + n].name || '') + '</div><div class="i">' + xx + '</div><div class="ii">' + (n == 1 ? 0 : n) + '</div><canvas id="rus' + r + '"></canvas></div>';
                
            }

        };

        html += '</div>';

    };

    table.innerHTML += html;

    // risujem atomi

    var atom, canvas;

    for (var y = 0; y < 8; y++) {

        (function(y) {

            window.setTimeout(function() {

                n = Math.pow(2, y);

                for (var x = 0; x < n; x++) {

                    rus = x + n;
                    xx = x > 7 ? x + 1 : x;

                    canvas = document.getElementById('rus' + rus);
                    canvas.width = canvas.height = 120;

                    atom = new Atom({
                        canvas: canvas,
                        rus: rus,
                        radius: canvas.width / 2
                    });

                    atom.draw();

                };

            }, y * 100);

        }(y));

    };

})();