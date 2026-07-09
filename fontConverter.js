// =======================================
// BioLoom Font Converter
// PART 1
// Replace the entire file with this.
// =======================================

const FONT_STYLES = [
    "bold",
    "italic",
    "boldItalic",
    "monospace",
    "double"
];

const FONT_MAPS = {

    bold: {},

    italic: {},

    boldItalic: {},

    monospace: {},

    double: {}

};

const normalUpper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const normalLower = "abcdefghijklmnopqrstuvwxyz";

const boldUpper = [..."𝗔𝗕𝗖𝗗𝗘𝗙𝗚𝗛𝗜𝗝𝗞𝗟𝗠𝗡𝗢𝗣𝗤𝗥𝗦𝗧𝗨𝗩𝗪𝗫𝗬𝗭"];
const boldLower = [..."𝗮𝗯𝗰𝗱𝗲𝗳𝗴𝗵𝗶𝗷𝗸𝗹𝗺𝗻𝗼𝗽𝗾𝗿𝘀𝘁𝘂𝘃𝘄𝘅𝘆𝘇"];

const italicUpper = [..."𝘈𝘉𝘊𝘋𝘌𝘍𝘎𝘏𝘐𝘑𝘒𝘓𝘔𝘕𝘖𝘗𝘘𝘙𝘚𝘛𝘜𝘝𝘞𝘟𝘠𝘡"];
const italicLower = [..."𝘢𝘣𝘤𝘥𝘦𝘧𝘨𝘩𝘪𝘫𝘬𝘭𝘮𝘯𝘰𝘱𝘲𝘳𝘴𝘵𝘶𝘷𝘸𝘹𝘺𝘻"];

const boldItalicUpper=[..."𝘼𝘽𝘾𝘿𝙀𝙁𝙂𝙃𝙄𝙅𝙆𝙇𝙈𝙉𝙊𝙋𝙌𝙍𝙎𝙏𝙐𝙑𝙒𝙓𝙔𝙕"];
const boldItalicLower=[..."𝙖𝙗𝙘𝙙𝙚𝙛𝙜𝙝𝙞𝙟𝙠𝙡𝙢𝙣𝙤𝙥𝙦𝙧𝙨𝙩𝙪𝙫𝙬𝙭𝙮𝙯"];

const monoUpper=[..."𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉"];
const monoLower=[..."𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣"];

const doubleUpper=[..."𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ"];
const doubleLower=[..."𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫"];

buildMap("bold",boldUpper,boldLower);
buildMap("italic",italicUpper,italicLower);
buildMap("boldItalic",boldItalicUpper,boldItalicLower);
buildMap("monospace",monoUpper,monoLower);
buildMap("double",doubleUpper,doubleLower);

function buildMap(style,upper,lower){

    for(let i=0;i<26;i++){

        FONT_MAPS[style][normalUpper[i]]=upper[i];
        FONT_MAPS[style][normalLower[i]]=lower[i];

    }

}

function convertFont(text,style){

    const map=FONT_MAPS[style];

    if(!map) return text;

    let output="";

    for(const ch of text){

        output += map[ch] || ch;

    }

    return output;

}

function styleGeneratedBios(bios){

    return bios.map((bio,index)=>{

        const style =
            FONT_STYLES[index % FONT_STYLES.length];

        return convertFont(bio,style);

    });

}