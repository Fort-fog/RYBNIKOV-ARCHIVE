var app = document.getElementById('wrap_3d'),
		en = document.getElementById('data_n'),
		ek = document.getElementById('data_k'),
		ea = document.getElementById('data_a'),
		ed = document.getElementById('data_d'),
		eb = document.getElementById('btn_send');

for (var key in DATABASE) {
		for (var data in DATABASE[key]) {
				if (data == 'name') {
						var o = document.createElement('option');
						var n = key.split(';');
						if (n[0] == '0' && n[1] == '1') n[1] = 0;
						o.text = DATABASE[key]['name'] + ' (' + n[0] + '/' + n[1] + ')';
						o.value = key;
						ea.add(o);
						continue;
				}
		}
}

ea.onchange = function(arg) {
		var a = ea.options[ea.selectedIndex].value,
				d = ed.options[ed.selectedIndex].value;
		console.log(a);
		if(a !== '0') {

				en.disabled = true;
				ek.disabled = true;
				a = a.split(';');
				if (a[1] !== '0') {
						for (var i = 0; i <= 7; i++) {
								if (Math.pow(2, i) == a[1]) {
										var t = i;
										break;
								}
						};
				} else {
						t = 0;
				}
				en.selectedIndex = t;
				ek.value = a[0];
				PRE_INIT(t + ';' + a[0] + ';' + d)
		} else {
				en.disabled = false;
				ek.disabled = false;
		}
}

eb.onclick = function() {
	var n = en.options[en.selectedIndex].value,
			k = ek.value,
			d = ed.options[ed.selectedIndex].value;

	en.disabled = false;
	ek.disabled = false;

	for(var i in ea.options) {
			if (ea.options[i].value == (k + ';' + Math.pow(2, n))) {
					ea.selectedIndex = i;
					break;
			} else if (i <= ea.options.length) {
					ea.selectedIndex = 0;
			}
	};
	PRE_INIT(n + ';' + k + ';' + d);
}

window.addEventListener("mousewheel",function(e){
	if(e.target.tagName=='CANVAS'){
		e.preventDefault();
		return false;
	}
});