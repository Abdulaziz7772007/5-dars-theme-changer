const themeBtn = document.getElementById('theme-toggle')
const fontIncBtn = document.getElementById('font-plus')
const fontDecBtn = document.getElementById('font-minus')
const body = document.body
const carName = document.querySelector("#carName")

// Theme klasslarini ketma-ket almashtirish
const themes = ['Lamborghini', 'Porsche', "BMW", "Mersades", "Audi"]
let currentTheme = 0

themeBtn.addEventListener('click', () => {
	carName.textContent = themes[currentTheme+1]

	body.classList.remove(themes[currentTheme])
	currentTheme = (currentTheme + 1) % themes.length
	body.classList.add(themes[currentTheme])
})

// Font o'lchamini o'zgartirish
let fontSize = 16
fontIncBtn.addEventListener('click', () => {
	fontSize += 2
	body.style.fontSize = fontSize + 'px'
})
fontDecBtn.addEventListener('click', () => {
	if (fontSize > 10) {
		fontSize -= 2
		body.style.fontSize = fontSize + 'px'
	}
})



