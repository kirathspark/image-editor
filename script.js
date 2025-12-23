const filters = {

 Brightness:{
    value: 100,
    min: 0,
    max: 200,
    unit: "%",

 },
 Contrast:{
    value: 100,
    min: 0,
    max: 200,
    unit: "%",

 },
 Exposure:{
    value: 100,
    min: 0,
    max: 200,
    unit: "%",

 },
 Saturation:{
    value: 100,
    min: 0,
    max: 200,
    unit: "%",

 },
 Huerotation:{ 
    value: 0,
    min: 0,
    max: 360,
    unit: "deg",

 },
 Blur:{
    value: 0,
    min: 0,
    max: 20,
    unit: "px",

 },
 Grayscale:{
    value: 0,
    min: 0,
    max: 100,
    unit: "%",

 },
 sepia:{
    value: 0,
    min: 0,
    max: 100,
    unit: "%",

 },
 Opacity:{
    value: 100,
    min: 0,
    max: 100,
    unit: "%",

 },
 invert:{
    value: 0,
    min: 0,
    max: 100,
    unit: "%",

 },


}
const filtersContainer = document.querySelector(".filters")
const imagecanvas = document.querySelector("#image-canvas")
const imageinput = document.querySelector("#image-input")
console.log(imagecanvas) 
const canvasCtx = imagecanvas.getContext("2d")
let file = null
let image = null
function createFilterElement( name, unit ="%", value, min, max){
    const div = document.createElement("div")
    div.classList.add("filter")
    const input = document.createElement("input")
    input.type = "range"
    input.min = min
    input.max = max
    input.id = name
    input.value = value
    const p = document.createElement("p")
    p.innerText= name 
    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input" , (event) => {
      filters[ name ].value = input.value 
      applyfilter()
    })

    return div
}
Object.keys(filters).forEach(key=>{

    const filterElement = createFilterElement(key, filters[key].unit, filters[key].value, filters[key].min, filters[key].max)

    filtersContainer.appendChild(filterElement)


})
imageinput.addEventListener("change", (event) =>{

   const file = event.target.files[0]

   const img = new Image()
   img.src = URL.createObjectURL(file)
   const imageplaceholder = document.querySelector(".placeholder")
   imageplaceholder.style.display = "none"

   img.onload = () => {
      imagecanvas.width = img.width
      imagecanvas.height = img.height
      canvasCtx.drawImage(img, 0, 0)
   }

   
      
})
function applyfilter(){
   canvasCtx.filter = `brightness(${filters.Brightness.value}${filters.Brightness.unit})`
   canvasCtx.filter = `contrast(${filters.Contrast.value}${filters.Contrast.unit})
    saturate(${filters.Saturation.value}${filters.Saturation.unit})
    hue-rotate(${filters.Huerotation.value}${filters.Huerotation.unit})
    blur(${filters.Blur.value}${filters.Blur.unit})
    grayscale(${filters.Grayscale.value}${filters.Grayscale.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    invert(${filters.invert.value}${filters.invert.unit})
    opacity(${filters.Opacity.value}${filters.Opacity.unit})`
canvasCtx.drawImage(image, 0, 0)
}
