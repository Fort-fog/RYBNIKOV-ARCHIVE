/*
    Руская православная элементарная система единства периодичности электроатомов Вселенной.
    (с) 1997, Рыбников Юрий Степанович.

    Автор программы: (с) 2014, Добуланс Андрей <rellder@outlook.com>
    Версия программы: 1.1
*/

(function() {

    var COLORS = ['#8e729a', '#D83BFF', '#6666FF', '#36CDFF', '#01E582', '#F4ED00', '#F89924', '#FF261B'];

    var Atom = function(options) {

        this.canvas = options.canvas;
        this.ctx = this.canvas.getContext('2d');

        this.rus = options.rus;
        this.index = options.index;
        this.space = options.space || 0;
        this.radius = options.radius - this.space;

        if (this.rus > 0 && this.rus < 256) {

            // nahodim period i nomer po RUS
            
            for (var n = 0; n < 8; n++) {

                nn = Math.pow(2, n);

                for (var i = 0; i < nn; i++) {

                    ii = i > 7 ? i + 1 : i; // periskakivjem 8 kolonku

                    if (this.rus == (i + nn)) {

                        this.index = [n, ii];
                        // console.log(DATABASE[ii + ';' + nn].name);
                        break;

                    }
                };

            };

        }

        this.draw = function(scale) {

            scale = scale || 1.0;

            var N = this.index[0];
            var C = this.index[1];
            var R = this.radius;

            var nn, r, color;

            var width = this.canvas.width;
            var height = this.canvas.height;

            var nw = (width * scale);
            var nh = (height * scale);

            this.ctx.save();
            this.ctx.clearRect(0, 0, width, height);
            this.ctx.translate(-( (nw - width) / 2 ), -( (nh - height) / 2 ));
            this.ctx.scale(scale, scale);
            
            for (var n = 0; n <= N; n++) {

                nn = Math.pow(2, n);
                r = R / nn; // radius atoma na tekusem urovne
                color = COLORS[n];

                // nulivaja kolonka
                if (C == 0) {
                    
                    this.vserod( R, R, R, '#6f4d7e' );

                    if (n != N) {
                        this.vserod( (R - r / 2), R, r / 2, color );
                        this.vserod( (R + r / 2), R, r / 2, color );
                    }

                } else {

                    // poslednij urovenj
                    if (n == N) {

                        // risujem urovenj
                        for (var i = 0; i <= (C / 2 - 1); i++) {
                            this.vserod( (R - (r * (1 + 2 * i))), R, r, color );
                            this.vserod( (R + (r * (1 + 2 * i))), R, r, color );
                        };

                        // necetnije atomi / 2
                        if (C % 2) {
                            this.vserod( (R - r * (C - 1)) - r / 2, R, r / 2, color );
                            this.vserod( (R + r * (C - 1)) + r / 2, R, r / 2, color );
                        }

                    } else {

                        // vse urovni, krome poslednego
                        for (var i = 0; i < Math.pow(2, n) ; i++) {
                            this.vserod( (r + i * (2 * r)), R, r, color );
                        };

                    }

                }

            };

            this.ctx.restore();

        }

        this.vserod = function(x, y, r, c) {
            this.ctx.beginPath();
            this.ctx.arc((this.canvas.width / 2) - this.radius + x, this.space + y, r, 0, Math.PI * 2, false);
            this.ctx.lineWidth = 1;
            this.ctx.strokeStyle = c || '#000000';
            this.ctx.stroke();
        }

    }

    window.Atom = Atom;

})();