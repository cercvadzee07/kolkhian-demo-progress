// Everything that changes on the page. Public: no private information, no real names.
const DATA = {
updated: "January 2, 2027",
// Work that is not a step of a part, shown under "Working on now"
now: [],
/* Newest first. media: a .jpg, .png or .gif in media/, no videos. check: questions for the owners, or [].
   Never change an id: browsers remember what was checked. */
news: [
{id:"painted-map-1",part:5,date:"January 2, 2027",title:"The map now looks painted",media:"media/painted-village-1.jpg",alt:"Our hero in a red coat runs up an earth-red path through a painted village with stone houses, warm brown wood and tall stone towers",
text:'The village, the mill and the river run in Unreal, and now the whole map looks painted, like an old Georgian fresco. This picture and <a href="media/painted-jump-1.jpg">the jump</a> are from the running game. <a href="media/painted-mill-1.jpg">The mill</a> and <a href="media/painted-river-1.jpg">the river bridge</a> are the same map, seen in the Unreal editor. The look of the Nat\'siliani is an early version. His body model was made with <a href="https://www.meshy.ai">Meshy</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, changed by us.',check:[]},
{id:"screens-1",part:9,date:"December 31, 2026",title:"First idea for the game screens",media:"media/main-menu-1.jpg",alt:"The main menu as a dark blue embroidered Georgian cloth with the title ნაწილიანი, over a green valley with our hero and a stone tower",
text:'Every screen looks like embroidered Georgian cloth. When the hero is hurt, stitches come out of the <a href="media/health-bar-1.gif">health band</a>, and healing sews them back. See also <a href="media/inventory-1.jpg">the inventory</a>. These are only pictures, not working screens, and the items and numbers are examples. The hero\'s body model was made with <a href="https://www.meshy.ai">Meshy</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, changed by us.',check:["Do you like the cloth style?"]},
{id:"open-land-1",part:5,date:"December 31, 2026",title:"The village, the mill and the river on one open land",media:"media/land-above-2.jpg",alt:"The land from above: a village with stone towers, a forest path, an old mill at a stream, and a wooden bridge over a river",
text:'A path goes from the village through the forest to an old water mill, and on to a river with a wooden bridge. These are pictures from Blender, not the game yet, and they can still change. See <a href="media/village-road-1.jpg">the road into the village</a>, <a href="media/forest-path-1.jpg">the forest path</a>, <a href="media/mill-1.jpg">the mill</a>, <a href="media/river-bridge-1.jpg">the river</a> and <a href="media/river-sunset-1.jpg">the bridge at sunset</a>. The hero\'s body model was made with <a href="https://www.meshy.ai">Meshy</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, changed by us.',check:[]},
{id:"village-1",part:5,date:"December 31, 2026",title:"First version of the village",media:"media/village-above-1.jpg",alt:"A mountain village from above, with stone houses, five tall stone towers, paths, stone walls and haystacks on a green slope",
text:'Houses, towers, paths, walls and fences, all made by us. This is a picture from Blender, not the game yet, and it can still change. <a href="media/village-street-1.jpg">See it from the street</a>. The hero\'s body model was made with <a href="https://www.meshy.ai">Meshy</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>.',check:[]},
{id:"natsiliani-1",part:2,date:"December 31, 2026",title:"First look at the Nat'siliani",media:"media/natsiliani-1.jpg",alt:"Our hero in a dark red coat and grey hat, seen from behind, looks over a green meadow to a tall stone tower with mountains behind",
text:'Our hero in the village, next to a Svan tower. This is a test picture made in Blender, not the game yet, and his look is not final. Body model made with <a href="https://www.meshy.ai">Meshy</a>, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>, changed by us.',check:["Do you like the look of the hero?","Do the new trees look right?"]},
{id:"new-start",part:1,date:"December 31, 2026",title:"A new start for the demo",media:"media/g1-green-summer-day.jpg",alt:"A real photo of a green valley with stone towers and snowy peaks above, and an Unreal picture of a green valley with a river below",
text:'The demo now starts in a village under high mountains. The look is stylized realism: smooth simple shapes with realistic light, fog and water, on a green summer day. Top: a real photo of Ushguli in Svaneti. Bottom: only a reference from Unreal, not our game. Photo: Arian Zwegers, <a href="https://creativecommons.org/licenses/by/2.0/">CC BY 2.0</a>, cropped, from Wikimedia Commons. Unreal scene: "Ultimate Realistic Nature Pack" by Lixun Dai, from Fab.',check:[]},
{id:"kept-movement",part:3,date:"December 31, 2026",title:"We keep the movement",media:"media/movement-18.jpg",alt:"The test character moving in a gray test level",
text:"Walking, running, sprinting, crouching, jumping, climbing and wall jumps come with us from the earlier work. The picture shows a test level and a test body.",
check:["Which speeds feel best for the run and the sprint?","Does the stop after a sprint look natural?","Do the crouch and the wall jumps feel right?"]},
{id:"kept-fight",part:3,date:"December 31, 2026",title:"We keep the khanjali fight",media:"media/fight-6.jpg",alt:"The khanjali fight against a plain test enemy",
text:"Quick hits, a strong hit, block, kick and dodge, against one plain test enemy.",
check:["Do the hits look right?","Do the dodge and the steps near the enemy feel good?"]},
{id:"kept-khanjali",part:3,date:"December 31, 2026",title:"The khanjali 3D model",media:"media/khanjali.jpg",alt:"Pictures of the khanjali and its sheath from several sides",
text:"The dagger and its sheath, made by us. The test set shows if it also fits the new look.",check:[]},
],
/* state of a step: "done", "doing", "you" (the owners' turn) or "" (not started).
   A step: [name, state, note, id of a news card] */
parts: [
{name:"Workspace",icon:"start",goal:"The earlier movement and fight run from the new project, and the updates work.",more:[["What we do","We prepare the project, the notes, the plan and this page."],["Why it is first","Everything after it goes faster, and no earlier work is lost."]],steps:[
["New project branch with the newest movement and fight","done"],
["Decisions and rules are written down","done"],
["Plan for the test set","done"],
["Updates arrive in our Discord","done"],
["The game opens from the new project on the main PC",""],
]},
{name:"Test set",icon:"tree",goal:"A tower, a rock, a tree and grass look like one game and run at 60 FPS.",more:[["What we do","Four small things that show the look of the whole game, before we build any map."],["What can be hard","Smooth simple shapes that still look real, and 60 FPS without upscaling."]],steps:[
["Test picture of the chosen style","done","","natsiliani-1"],
["A Svan tower","doing","Model made, waits for a test in Unreal"],
["A rock","doing","Model made, waits for a test in Unreal"],
["A tree","doing","Model made, waits for a test in Unreal"],
["Grass","doing","Model made, waits for a test in Unreal"],
["Summer light and fog",""],
["60 FPS on an RTX 4060",""],
]},
{name:"Movement and first fight",icon:"dagger",goal:"Both feel good to us.",more:[["How it should feel","Movement is grounded, but quick to start, stop and turn. The khanjali has quick slashes."],["What is ready","Most of it was made earlier. Now we play it and say what feels wrong."]],steps:[
["Jumps","done"],
["Stairs","done"],
["Climbing and going over low walls","done"],
["Walk, run, sprint and stops","you","Waits for a play test","kept-movement"],
["Crouch and wall jumps","you","Waits for a play test","kept-movement"],
["Fighting with the khanjali","you","Waits for a play test","kept-fight"],
["A fight with one test enemy is fun for 5 minutes",""],
]},
{name:"The whole land, roughly",icon:"mountain",goal:"You can walk over the rough 5 x 5 km map.",more:[["What we do","We shape mountains, valleys and rivers by hand, first without detail."],["Why like this","The village then stands in a real place, and the far mountains are already there."]],steps:[
["A simple drawing of the map",""],
["Mountains, valleys and rivers",""],
["You can walk from one side to the other",""],
]},
{name:"The village",icon:"tower",goal:"About 1 x 1 km around the village looks final.",more:[["What we do","We build our own village with Svan towers, houses, paths and fields."],["What can be hard","Many buildings and plants at 60 FPS."]],steps:[
["Towers and houses","doing","First version is in Unreal","painted-map-1"],
["Paths, fields and fences","doing","First version is in Unreal","painted-map-1"],
["Forest and rocks around it","doing","First version is in Unreal","painted-map-1"],
["It runs well on an RTX 4060",""],
]},
{name:"Day, night and weather",icon:"sun",goal:"They change while you play, and it still runs well.",more:[["How it should feel","A green summer day first. Then evening, night, fog and rain."]],steps:[
["Day and night",""],
["Fog and rain",""],
]},
{name:"Story and waking up",icon:"beast",goal:"The demo story can be played, and somebody finds you when you die.",more:[["What is decided","When you die, somebody finds you and brings you to their house."]],first:"the story of the demo",steps:[
["The story of the demo",""],
["Somebody finds you and you wake up in a house",""],
["You can play the story from start to end",""],
]},
{name:"More fighting",icon:"axe",goal:"The enemies of the demo can be fought and beaten.",more:[["What we do","The first real enemies, and then more weapons after the khanjali."]],first:"which enemies, and how many",steps:[
["The real player","doing","First version runs in Unreal","painted-map-1"],
["The first real enemy",""],
["The other enemies of the demo",""],
]},
{name:"Finish",icon:"borj",goal:"A friend plays from the menu to the end without help.",more:[["What we do","Menu, sounds, credits and fixing what is broken."]],steps:[
["Menu, saving and sounds",""],
["The game works from the menu to the end",""],
["A friend plays it without help",""],
]},
],
/* What we finished, newest first: [date, text, pictures (optional, up to 4)]. Each new line is also posted in Discord. */
log: [
["January 2, 2027","The whole map now looks painted, like an old Georgian fresco. The first two pictures are from the running game, the other two are from the Unreal editor. The look of the Nat'siliani is an early version. His body model was made with Meshy (CC BY 4.0), changed by us.","media/painted-village-1.jpg","media/painted-jump-1.jpg","media/painted-mill-1.jpg","media/painted-river-1.jpg"],
["January 2, 2027","The map now runs in Unreal, and we can play there as the Nat'siliani. Stone, paths, wood, trees and grass are new. The first two pictures are from the running game, the other two are from the Unreal editor. His look is an early version. His body model was made with Meshy (CC BY 4.0), changed by us.","media/unreal-village-1.jpg","media/unreal-sprint-1.jpg","media/unreal-mill-1.jpg","media/unreal-river-1.jpg"],
["December 31, 2026","A first idea for the game screens: main menu, health and inventory, all like embroidered Georgian cloth. These are only pictures, not working screens yet, and the items and numbers are examples. The hero's body model was made with Meshy (CC BY 4.0).","media/main-menu-1.jpg","media/health-bar-1.gif","media/inventory-1.jpg"],
["December 31, 2026","The village now has a real road that comes up from the valley. In the last picture it started from nowhere. These are test pictures from Blender, not the game yet.","media/village-road-1.jpg","media/land-above-2.jpg"],
["December 31, 2026","The village, an old water mill and a river with a wooden bridge now stand on one open land. These are test pictures from Blender, not the game yet.","media/land-above-1.jpg","media/forest-path-1.jpg","media/mill-1.jpg","media/river-bridge-1.jpg"],
["December 31, 2026","First version of our village: houses, towers, paths, walls and fences. These are test pictures from Blender, not the game yet.","media/village-street-1.jpg","media/village-above-1.jpg"],
["December 31, 2026","First look at our hero, the Nat'siliani, next to a Svan tower. It is a test picture, not the game yet.","media/natsiliani-1.jpg"],
["December 31, 2026","This page is online, and its updates arrive in our Discord."],
["December 31, 2026","The test set is planned: a Svan tower, a rock, a tree and some grass."],
["December 31, 2026","The new project branch is ready, with all the earlier movement and fight work.","media/movement-18.jpg"],
],
};
if (typeof module !== "undefined") module.exports = DATA;
