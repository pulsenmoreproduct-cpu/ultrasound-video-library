const data = {

heart:[
"Four-Chamber Heart View",
"BPP Heart Assessment"
],

brain:[
"Brain Example"
],

spine:[
"Spine Assessment"
],

face:[
"Facial Profile"
],

abdomen:[
"Biometry Assessment"
],

limbs:[
"Limb Assessment"
],

other:[
"Placenta Assessment",
"High-Risk Doppler Assessment"
]

};

function showCategory(category){

let output = "";

data[category].forEach(video => {

output += `
<div class="video-card">
<h3>${video}</h3>
<p>Video placeholder</p>
</div>
`;

});

document.getElementById("videos").innerHTML = output;

}

