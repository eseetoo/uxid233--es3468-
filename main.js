console.log("hi");
const zodiac_signs = 
 
    [{sign: "Capricorn",
    id: "capricorn",
    jelly: "You are Pinecone Tree!",
    start_month: 12,
    start_day: 22,
    end_month: 1,
    end_day: 19,
    sound: "audio/cap.mp3",
    image_id: "jellies/pinecone.png",
    image_alt: "smiling pinecone tree stuffed animal",
    description: "ambitious, disciplined, reserved",
    sound: "audio/sound1.mp3",
    title: "Capricorn Audio"},

    {sign: "Aquarius",
    id: "aquarius",
    jelly: "You are Ort and Tum Acorns!",
    start_month: 1,
    start_day: 20,
    end_month: 2,
    end_day: 18,
    sound: "audio/aqua.mp3",
    image_id: "jellies/acorns.png",
    image_alt: "2 smiling acorn stuffed animals",
    description: "unconventional, intellectual, independent",
    sound: "audio/sound2.mp3",
    title: "Capricorn Audio"},

    {sign: "Pisces",
    id: "pisces",
    jelly: "You are Coral!",
    start_month: 2,
    start_day: 19,
    end_month: 3,
    end_day: 20,
    sound: "audio/pisc.mp3",
    image_id: "jellies/coral.png",
    image_alt: "pink smiling coral stuffed animal",
    description: "empathetic, imaginative, dreamy",
    sound: "audio/sound3.mp3",
    title: "Capricorn Audio"},

    {sign: "Aries",
    id: "aries",
    jelly: "You are Boiled Egg Geek!",
    start_month: 3,
    start_day: 21,
    end_month: 4,
    end_day: 19,
    sound: "audio/aries.mp3",
    image_id: "jellies/egg.png",
    image_alt: "smiling boiled egg with glasses stuffed animal",
    description: "bold, impulsive, passionate",
    sound: "audio/sound4.mp3",
    title: "Capricorn Audio"},

    {sign: "Taurus",
    id: "taurus",
    jelly: "You are Soyella Edamame Bean!",
    start_month: 4,
    start_day: 20,
    end_month: 5,
    end_day: 20,
    sound: "audio/taur.mp3",
    image_id: "jellies/soyella.png",
    image_alt: "smiling edamame bean stuffed animal",
    description: "loyal, grounded, stubborn",
    sound: "audio/sound5.mp3",
    title: "Capricorn Audio"},

    {sign: "Gemini",
    id: "gemini",
    jelly: "You are Pebble!",
    start_month: 5,
    start_day: 21,
    end_month: 6,
    end_day: 20,
    sound: "audio/gem.mp3",
    image_id: "jellies/pebble.png",
    image_alt: "smiling pebble stuffed animal",
    description: "witty, curious, adaptable",
    sound: "audio/sound6.mp3",
    title: "Capricorn Audio"},

    {sign: "Cancer",
    id: "cancer",
    jelly: "You are Sports Kettlebell!",
    start_month: 6,
    start_day: 21,
    end_month: 7,
    end_day: 22,
    sound: "audio/canc.mp3",
    image_id: "jellies/kettleboard.png",
    image_alt: "smiling kettlebell stuffed animal",
    description: "nurturing, intuitive, sentimental",
    sound: "audio/sound7.mp3",
    title: "Capricorn Audio"},

    {sign: "Leo",
    id: "leo",
    jelly:"You are Egglantine Egg on Toast!",
    start_month: 7,
    start_day: 23,
    end_month: 8,
    end_day: 22,
    sound: "audio/leo.mp3",
    image_id: "jellies/eggToast.png",
    image_alt: "smiling egg on toast stuffed animal",
    description: "charismatic, confident, dramatic",
    sound: "audio/sound8.mp3",
    title: "Capricorn Audio"},

    {sign: "Virgo",
    id: "virgo",
    jelly: "You are Bagel!",
    start_month: 8,
    start_day: 23,
    end_month: 9,
    end_day: 22,
    sound: "audio/virg.mp3",
    image_id: "jellies/bagel.png",
    image_alt: "smiling bagel stuffed animal",
    description: "analytical, meticulous, practical",
    sound: "audio/sound9.mp3",
    title: "Capricorn Audio"},

    {sign: "Libra",
    id: "libra",
    jelly: "You are Happy Raindrop!",
    start_month: 9,
    start_day: 23,
    end_month: 10,
    end_day: 22,
    sound: "audio/lib.mp3",
    image_id: "jellies/raindrop.png",
    image_alt: "smiling blue raindrop stuffed animal",
    description: "charming, diplomatic, indecisive",
    sound: "audio/sound10.mp3",
    title: "Capricorn Audio"},

    {sign: "Scorpio",
    id: "scorpio",
    jelly: "You are Space Comet!",
    start_month: 10,
    start_day: 23,
    end_month: 11,
    end_day: 21,
    sound: "audio/scorp.mp3",
    image_id: "jellies/comet.png",
    image_alt: "smiling orange space comet stuffed animal",
    description: "intense, mysterious, magnetic",
    sound: "audio/sound11.mp3",
    title: "Capricorn Audio"},

    {sign: "Sagittarius",
    id: "sagittarius",
    jelly: "You are Eggetha Egg and Lance Soldier!",
    start_month: 11,
    start_day: 22,
    end_month: 12,
    end_day: 21,
    sound: "audio/sag.mp3",
    image_id: "jellies/eggetha.png",
    image_alt: "smiling egg and egg holder stuffed animal",
    description: "adventurous, optimistic, restless",
    sound: "audio/sound12.mp3",
    title: "Capricorn Audio"}];

    console.log(zodiac_signs)

    function welcome() {
        console.log("Welcome, enter your birthday.");
    }
    function play_sign_sound() {
        console.log("play_sign_sound: plays selected sign's audio clip");
    }
  
    function open_help() {
        console.log("open_help: opens help page")
    }
    
    function save_last_sign() {
        console.log("save_last_sign: saves last sign")
    }




const number_of_zodiac = zodiac_signs.length

for (let i=0; i < number_of_zodiac; i++) {
    console.log(`${i+1}. ${zodiac_signs[i].sign}`)
};
  
function get_sign(month, day) {
    for (const sign of zodiac_signs) {
        if(month === sign.start_month && day >= sign.start_day || month === sign.end_month && day <= sign.end_day){
            return sign;
        }
    }
    return null;
    };


const text_ul = document.querySelector('#output_text');
const button = document.querySelector('#submit');
const date = document.querySelector('#date');
const text = document.querySelector('#text');


const result = document.querySelector('#result');

const jellies = document.querySelector('#jellies');


zodiac_signs.forEach(zodiac => {
    const p = document.createElement('button');

    p.textContent = zodiac.sign;
    p.id = zodiac.id;
    p.classList.add('zodiac_button');

    const current_sound = new Audio(zodiac.sound);

    p.addEventListener('click', () => {
        show_result(zodiac);

        stop_sounds();


        current_sound.play();

        audio_files.push(current_sound);
    });

    text.appendChild(p);
});


function show_result(sign) {
    result.textContent = sign.jelly;
    jellies.src = sign.image_id;
    jellies.alt = sign.image_alt;

    stop_sounds();

    const the_sound = new Audio(sign.sound);
    the_sound.play();
    audio_files.push(the_sound);
}

const audio_player = document.querySelector('#audio_button');
const stop_button = document.createElement('button');
stop_button.textContent = 'Stop Audio';
stop_button.classList.add('stop_button');

stop_button.addEventListener('click', () => {
    stop_sounds();
});

audio_button.appendChild(stop_button);


const audio_files = [];

for (const sign of zodiac_signs) {
    const sound = new Audio(sign.sound);
    audio_files.push(sound);
}

function stop_sounds() {
    for(const current_sound of audio_files) {
        current_sound.pause();
        current_sound.currentTime = 0;
    }
}

function render() {
    if (date.value) {
        const value = date.value;
        const month = Number(value[5] + value[6]);
        const day = Number(value[8] + value[9]);

        const sign = get_sign(month, day);

        if (sign) {
            show_result(sign);
        }
    }
};

if (button) {
    button.addEventListener('click', () => {
        render();
    })
};






if (button) {
button.addEventListener('click', () => {
    console.log('submit clicked');
})
};

if (date) {
    date.addEventListener('change', () => {
        console.log('date changed');
    })
};

const help_button = document.querySelector("#help");
const help_text = document.querySelector("#help_text");
help_button.addEventListener("click", () => {
    if (help_button.textContent == "Help"){
        help_button.textContent = "Hide text";
        help_text.style.visibility ="visible";
        help_text.textContent = "This website tells you what Jellycat you are based off of your zodiac sign. Select a sign or enter your birthday to find out what Jellycat you are! "
    }

    else {
        help_button.textContent = "Help";
        help_text.style.visibility = "hidden";
        help_text.textContent = ""
    }

    
});




