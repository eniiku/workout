import { useState } from "react";

const DAVID_COLOR  = "#C8F135";
const DOMO_COLOR   = "#FF6B9D";
const SHARED_COLOR = "#A78BFA";
const dark         = "#0D0D0D";
const card         = "#141416";
const cardBorder   = "#222225";
const muted        = "#555";

const muscleColors = {
  Quads:       { bg:"#1a2a0a", text:"#A8D832" },
  Glutes:      { bg:"#2a1a2a", text:"#D88BF5" },
  Hamstrings:  { bg:"#1a1a2a", text:"#7EB8F7" },
  Calves:      { bg:"#0a2020", text:"#4DD9C8" },
  Core:        { bg:"#2a1a0a", text:"#F4A24A" },
  Chest:       { bg:"#2a0a0a", text:"#FF7070" },
  Shoulders:   { bg:"#1a2020", text:"#60D0C0" },
  Triceps:     { bg:"#1a1520", text:"#C0A0F0" },
  Back:        { bg:"#0a1a2a", text:"#60AAEE" },
  Biceps:      { bg:"#1a2a1a", text:"#70D070" },
  "Full Body": { bg:"#2a1a10", text:"#F0A060" },
  Cardio:      { bg:"#200a0a", text:"#FF8080" },
  Obliques:    { bg:"#1a1a10", text:"#D0C050" },
  Mobility:    { bg:"#101a20", text:"#80B8D0" },
};

function MuscleTag({ label }) {
  const s = muscleColors[label] || { bg:"#1a1a1a", text:"#aaa" };
  return (
    <span style={{ background:s.bg, color:s.text, fontSize:9, fontWeight:800, letterSpacing:1.2,
      padding:"2px 7px", borderRadius:4, textTransform:"uppercase", whiteSpace:"nowrap",
      border:`1px solid ${s.text}22` }}>
      {label}
    </span>
  );
}

function ExerciseRow({ ex, accentColor, compact = false }) {
  return (
    <div className="ex-row" style={{
      display:"grid",
      gridTemplateColumns: compact ? "1fr 72px" : "1fr 55px 90px",
      padding: compact ? "10px 14px" : "13px 18px",
      borderBottom:`1px solid #1a1a1c`,
      background:"transparent", transition:".15s", alignItems:"start",
    }}>
      <div>
        <div style={{ display:"flex", alignItems:"center", gap:6, flexWrap:"wrap", marginBottom:2 }}>
          <span style={{ fontWeight:700, fontSize: compact ? 13 : 14, color:"#ddd" }}>{ex.name}</span>
          <MuscleTag label={ex.muscle} />
        </div>
        <div style={{ color:"#555", fontSize:11, lineHeight:1.4, marginTop:1 }}>{ex.tip}</div>
      </div>
      {!compact ? (
        <>
          <div style={{ textAlign:"center", color:accentColor, fontWeight:900, fontSize:20 }}>{ex.sets}</div>
          <div style={{ textAlign:"center", color:"#bbb", fontWeight:600, fontSize:12 }}>{ex.reps}</div>
        </>
      ) : (
        <div style={{ textAlign:"center", paddingTop:2 }}>
          <span style={{ color:accentColor, fontWeight:800, fontSize:12 }}>{ex.sets}×</span>
          <span style={{ color:"#bbb", fontWeight:600, fontSize:12 }}>{ex.reps}</span>
        </div>
      )}
    </div>
  );
}

// ── DATA ──────────────────────────────────────────────────────────────────────

const davidDays = [
  {
    label:"MON", name:"Legs — Quad Dominance", tag:"🔥 Leg Day", color:DAVID_COLOR,
    science:{
      why:"Monday is your first leg day of the week — quad-focused. Training legs twice per week with 72 hours between sessions is the optimal frequency for hypertrophy. We front-load the week with heavy compound squatting while your central nervous system is fresh. The goal is mechanical tension — the primary driver of muscle growth.",
      exercises:[
        { name:"Barbell Back Squat",      why:"The 5×5 protocol maximizes mechanical tension and neural adaptation simultaneously. Heavy squats release more testosterone and growth hormone than virtually any other movement — critical for a hard gainer trying to add size." },
        { name:"Leg Press (Wide & High)", why:"After heavy squats your stabilizers are fatigued. The leg press continues loading the quads and glutes safely, pushing into hypertrophy rep ranges without additional spinal load." },
        { name:"Bulgarian Split Squat",   why:"Single-leg training corrects left/right imbalances common in newer lifters. It also demands more hip flexor and core stabilization, producing greater total muscle activation per rep than bilateral squats." },
        { name:"Leg Extension",           why:"The only pure quad isolation exercise. At high reps it drives blood directly into the quad muscle belly — metabolic stress that complements the heavy mechanical tension work earlier in the session." },
        { name:"Walking Lunges (DB)",     why:"Continuous movement keeps tension on glutes and quads throughout the set. This accumulates metabolic stress and lactate buildup, which has been shown to boost local growth hormone release." },
        { name:"Standing Calf Raise",     why:"Calves are stubborn because they're used constantly in daily life. High volume (5 sets) with a slow eccentric forces the soleus and gastrocnemius into true overload — the only way to stimulate growth in this muscle group." },
        { name:"Weighted Plank",          why:"A strong core transfers force from your legs to the bar on every compound lift. Core bracing improves squat and deadlift performance directly — this is functional, not just aesthetic." },
      ]
    },
    exercises:[
      { name:"Barbell Back Squat",      sets:"5", reps:"5",        muscle:"Quads",  tip:"5×5 for maximum strength and growth stimulus." },
      { name:"Leg Press (Wide & High)", sets:"4", reps:"10–12",    muscle:"Quads",  tip:"Safely extend quad volume after heavy squats." },
      { name:"Bulgarian Split Squat",   sets:"4", reps:"10 each",  muscle:"Quads",  tip:"Single-leg work corrects imbalances." },
      { name:"Leg Extension",           sets:"3", reps:"15–20",    muscle:"Quads",  tip:"Pure quad isolation and metabolic finisher." },
      { name:"Walking Lunges (DB)",     sets:"3", reps:"20 steps", muscle:"Glutes", tip:"Continuous tension through glutes and quads." },
      { name:"Standing Calf Raise",     sets:"5", reps:"15",       muscle:"Calves", tip:"3-second slow eccentric for stubborn calves." },
      { name:"Weighted Plank",          sets:"3", reps:"45 sec",   muscle:"Core",   tip:"Core strength transfers to every compound lift." },
    ],
    recovery:{ icon:"🧊", label:"Cryo Lounge", tip:"15–20 min. Reduces inflammation and accelerates quad recovery." }
  },
  {
    label:"TUE", name:"Push — Chest / Shoulders / Triceps", tag:"Upper", color:"#F4A24A",
    science:{
      why:"Tuesday follows leg day deliberately — legs recover while the upper body is fresh. The push pattern trains chest, shoulders, and triceps together because they work synergistically in all pressing movements. This is more efficient than training them separately and matches how the body actually functions.",
      exercises:[
        { name:"Flat Barbell Bench Press",  why:"The gold standard for chest development. 5×5 builds raw strength and thickness across the pec. At 6'4\" the longer pressing path means heavier, lower-rep work is more effective for your leverages than chasing a pump." },
        { name:"Incline DB Press",          why:"The upper chest (clavicular head) is underdeveloped in most people. Filling it in creates a full, complete chest and is especially impactful at your height since it fills out the upper frame visually." },
        { name:"Seated DB Shoulder Press",  why:"Overhead pressing builds the anterior and medial deltoid, adding width to the shoulders. Wide shoulders relative to the waist create the V-taper — one of the most visually impactful things a tall guy can develop." },
        { name:"Cable Lateral Raise",       why:"Cables keep constant tension throughout the full range of motion, unlike dumbbells which lose tension at the bottom. This directly targets the medial delt — the muscle responsible for shoulder width." },
        { name:"Chest Dips (weighted)",     why:"When leaning forward, dips stretch the chest under load — a stretched muscle under tension produces maximum hypertrophic stimulus. Adding weight keeps you in a strength-building rep range." },
        { name:"Tricep Rope Pushdown",      why:"Triceps make up 2/3 of arm size. The rope allows your wrists to pronate at the bottom, fully contracting the lateral head — the most visible part of the tricep from the side." },
        { name:"Overhead Tricep Extension", why:"The only exercise that fully stretches the long head of the tricep. A muscle trained through its full stretch grows significantly more than one trained in a shortened position — this is why it's paired with the pushdown." },
      ]
    },
    exercises:[
      { name:"Flat Barbell Bench Press",  sets:"5", reps:"5",     muscle:"Chest",     tip:"5×5 for maximum chest thickness." },
      { name:"Incline DB Press",          sets:"4", reps:"8–10",  muscle:"Chest",     tip:"Builds the upper chest to fill your frame." },
      { name:"Seated DB Shoulder Press",  sets:"4", reps:"10–12", muscle:"Shoulders", tip:"Adds width for a V-taper look." },
      { name:"Cable Lateral Raise",       sets:"3", reps:"15–20", muscle:"Shoulders", tip:"Constant tension targets medial delt width." },
      { name:"Chest Dips (weighted)",     sets:"3", reps:"8–10",  muscle:"Chest",     tip:"Lean forward to bias chest. Add belt weight." },
      { name:"Tricep Rope Pushdown",      sets:"3", reps:"15",    muscle:"Triceps",   tip:"Flare hands at bottom for full contraction." },
      { name:"Overhead Tricep Extension", sets:"3", reps:"12",    muscle:"Triceps",   tip:"Trains the long head through full stretch." },
    ],
    recovery:{ icon:"🌡️", label:"Sauna", tip:"15 min. Heat exposure boosts growth hormone by up to 200%." }
  },
  {
    label:"WED", name:"Pull — Back / Biceps", tag:"Upper", color:"#F4A24A",
    science:{
      why:"Wednesday is the counterbalance to Tuesday's push work. Neglecting pull training creates muscle imbalances that lead to rounded shoulders and injury. For a tall guy, the back is one of the most visually impactful areas: wide lats create the V-taper, and a thick back makes you look powerful from every angle. Pull movements also train the biceps indirectly, so we finish with dedicated arm work.",
      exercises:[
        { name:"Weighted Pull-Up",          why:"At 6'4\" your lats have more length to develop than average — this is a structural advantage. Adding weight forces adaptation. Pronated grip maximizes lat recruitment versus underhand which biases biceps more." },
        { name:"Barbell Bent-Over Row",     why:"Rows build the thickness of the back while pull-ups build width. You need both. Pulling to the belly button with elbows flared hits mid-back; tucked elbows hits lats more — adjust based on feel." },
        { name:"Seated Cable Row (wide)",   why:"The cable maintains tension at full extension where free weights go slack. Wide grip targets the upper-mid back and rear delts, improving posture and shoulder health simultaneously." },
        { name:"Lat Pulldown (close grip)", why:"Close grip shifts emphasis to the lower lat — the part that creates the dramatic flare when you spread your back. Driving elbows DOWN (not back) keeps the lat engaged through the full movement." },
        { name:"Face Pull",                 why:"Face pulls train the rear delt and external rotators — muscles that are almost universally weak. They directly counteract the internal rotation from bench pressing, keeping your shoulders healthy for years of training." },
        { name:"EZ Bar Curl",               why:"The EZ bar reduces wrist strain versus a straight bar while still fully loading the bicep through its full range. 4×10 is the hypertrophy sweet spot — enough volume to drive growth without fatigue." },
        { name:"Hammer Curl",               why:"Neutral grip hits the brachialis — a muscle underneath the bicep. Developing the brachialis literally pushes the bicep up, making your arms look larger even without adding direct bicep size." },
      ]
    },
    exercises:[
      { name:"Weighted Pull-Up",          sets:"5", reps:"5–8",   muscle:"Back",     tip:"The ultimate lat builder. Add weight as you progress." },
      { name:"Barbell Bent-Over Row",     sets:"4", reps:"8",     muscle:"Back",     tip:"Builds back thickness. Pull to your belly button." },
      { name:"Seated Cable Row (wide)",   sets:"4", reps:"10–12", muscle:"Back",     tip:"Cable maintains tension at full extension." },
      { name:"Lat Pulldown (close grip)", sets:"3", reps:"12",    muscle:"Back",     tip:"Drive elbows DOWN — builds the lower lat flare." },
      { name:"Face Pull",                 sets:"3", reps:"15–20", muscle:"Shoulders",tip:"Non-negotiable for shoulder health on push/pull." },
      { name:"EZ Bar Curl",               sets:"4", reps:"10",    muscle:"Biceps",   tip:"Full ROM. No swinging. Control every rep." },
      { name:"Hammer Curl",               sets:"3", reps:"12",    muscle:"Biceps",   tip:"Brachialis growth pushes the bicep up visually." },
    ],
    recovery:{ icon:"🔥❄️", label:"Hot/Cold Plunge", tip:"3 rounds: 3 min hot → 1 min cold. Flushes metabolic waste from worked muscles." }
  },
  {
    label:"THU", name:"Legs — Posterior Chain", tag:"🔥 Leg Day", color:DAVID_COLOR,
    science:{
      why:"Your second leg day — focused on the posterior chain (hamstrings, glutes, lower back). These muscles make up the majority of total leg mass. Training them 72 hours after Monday's quad session means each muscle group gets hit twice per week — the optimal frequency supported by most hypertrophy research.",
      exercises:[
        { name:"Romanian Deadlift (RDL)",  why:"The most effective hamstring builder available. The hip-hinge pattern loads the hamstrings in a lengthened position — research consistently shows muscles trained at longer lengths grow more. The stretch reflex also loads connective tissue, building injury-resistant legs." },
        { name:"Hex/Trap Bar Deadlift",    why:"The trap bar shifts loading closer to your center of mass — especially beneficial at 6'4\" where conventional deadlift mechanics can be awkward. Allows maximum weight with optimal mechanics, producing full posterior chain power." },
        { name:"Lying Leg Curl",           why:"Isolation work the RDL can't replicate. The lying position trains the hamstring through knee flexion (one of its two functions), while the RDL only trains hip extension. You need both to fully develop the muscle from origin to insertion." },
        { name:"Sumo Goblet Squat (deep)", why:"The wide sumo stance shifts emphasis toward the glutes and inner thighs. Deep range of motion maximizes glute stretch — a critical factor in glute hypertrophy. The goblet hold keeps torso upright and core braced." },
        { name:"Hip Thrust (barbell)",     why:"The hip thrust trains the glute in its fully shortened/contracted position at peak load. Research shows hip thrusts produce greater glute EMG activation than any other exercise — this is the movement most responsible for the 'lifted' glute look." },
        { name:"Seated Leg Curl",          why:"The seated position places the hamstring in a more lengthened state at the hip, shifting emphasis to the proximal upper hamstring. Combining seated and lying versions ensures complete development of the muscle." },
        { name:"Seated Calf Raise",        why:"The seated position bends the knee, relaxing the gastrocnemius and isolating the soleus — a deep calf muscle that gives calves their thickness from the side. You cannot fully develop calves with only standing raises." },
      ]
    },
    exercises:[
      { name:"Romanian Deadlift (RDL)",  sets:"5", reps:"6–8",   muscle:"Hamstrings", tip:"Hip hinge — feel the full hamstring stretch." },
      { name:"Hex/Trap Bar Deadlift",    sets:"4", reps:"5",     muscle:"Hamstrings", tip:"Max posterior chain power with clean mechanics." },
      { name:"Lying Leg Curl",           sets:"4", reps:"10–12", muscle:"Hamstrings", tip:"Pause at peak contraction on every rep." },
      { name:"Sumo Goblet Squat (deep)", sets:"3", reps:"12–15", muscle:"Glutes",     tip:"Wide stance, deep range for maximum glute stretch." },
      { name:"Hip Thrust (barbell)",     sets:"4", reps:"12",    muscle:"Glutes",     tip:"Highest glute activation of any exercise. Squeeze at top." },
      { name:"Seated Leg Curl",          sets:"3", reps:"15",    muscle:"Hamstrings", tip:"Different angle than lying — hits upper hamstring." },
      { name:"Seated Calf Raise",        sets:"5", reps:"12–15", muscle:"Calves",     tip:"Isolates the soleus — can't skip this variation." },
    ],
    recovery:{ icon:"🧊", label:"Cryo Lounge", tip:"Deep posterior chain work responds exceptionally well to cryo — reduces DOMS by up to 40%." }
  },
  {
    label:"FRI", name:"Upper Body — Full Hypertrophy", tag:"Volume", color:"#7EB8F7",
    science:{
      why:"Friday is a full upper-body hypertrophy day using moderate weight and higher reps. Push and pull muscles have had 2–3 days to recover and are primed for volume work. The goal shifts from strength (heavy, low reps) to hypertrophy (metabolic stress, moderate weight, higher reps). Alternating between strength and volume throughout the week is how you build both size and density.",
      exercises:[
        { name:"DB Bench Press",         why:"Unlike the barbell, dumbbells allow each arm to move independently and allow a deeper chest stretch at the bottom — a key driver of hypertrophy beyond what the barbell provides." },
        { name:"Cable Chest Flye",       why:"Cables maintain resistance through the full arc including the contracted position where dumbbells go light. The 'peak squeeze' at the center drives inner chest fiber recruitment that pressing can't fully achieve." },
        { name:"Machine Row",            why:"Machines remove the stabilization demand, letting you push back muscles harder without core fatigue limiting the set. After two days of compound rowing, this drives a deep back pump that accelerates nutrient delivery." },
        { name:"DB Lateral Raise",       why:"High-rep lateral raises are one of the most reliable shoulder-widening strategies. The medial delt has a high percentage of slow-twitch fibers that respond better to higher rep ranges — 4×20 is optimal." },
        { name:"Incline DB Curl",        why:"The incline position creates a full stretch on the bicep's long head at the start of each rep. Muscles trained through maximum stretch respond with disproportionately high hypertrophy — this is a premium bicep builder." },
        { name:"Skull Crusher (EZ Bar)", why:"Loads the tricep in a fully lengthened position (arms extended overhead), maximizing long head stimulus. The EZ bar reduces wrist and elbow stress compared to a straight bar." },
        { name:"Shrugs (DB or Bar)",     why:"The traps are chronically undertrained and respond well to high-rep volume. Developed traps add significant mass to the upper back and create a powerful look when wearing clothes — a high-value finishing exercise." },
      ]
    },
    exercises:[
      { name:"DB Bench Press",         sets:"4", reps:"10–12", muscle:"Chest",     tip:"Greater ROM than barbell — feel the stretch." },
      { name:"Cable Chest Flye",       sets:"3", reps:"15",    muscle:"Chest",     tip:"Squeeze at center — constant cable tension." },
      { name:"Machine Row",            sets:"4", reps:"12",    muscle:"Back",      tip:"Pure back pump without stabilizer fatigue." },
      { name:"DB Lateral Raise",       sets:"4", reps:"20",    muscle:"Shoulders", tip:"High reps for slow-twitch medial delt fibers." },
      { name:"Incline DB Curl",        sets:"3", reps:"12",    muscle:"Biceps",    tip:"Full stretch at bottom = maximum bicep growth." },
      { name:"Skull Crusher (EZ Bar)", sets:"3", reps:"12",    muscle:"Triceps",   tip:"Elbows fixed. Full extension every rep." },
      { name:"Shrugs (DB or Bar)",     sets:"4", reps:"15",    muscle:"Back",      tip:"Trap development adds visual mass to upper back." },
    ],
    recovery:{ icon:"🌡️", label:"Sauna", tip:"20 min. End-of-week heat exposure reduces accumulated cortisol and promotes recovery." }
  },
  {
    label:"SAT", name:"Active Recovery + EOS Day", tag:"🌿 Recover", color:"#B87BF5",
    science:{
      why:"Active recovery increases blood flow to muscles worked this week, accelerating nutrient delivery and waste removal without creating new damage. Mobility work on this day directly improves range of motion for next week's lifts — better range means better muscle activation and fewer injuries over time.",
      exercises:[
        { name:"Incline Treadmill Walk",    why:"Low-intensity Zone 2 cardio promotes blood flow without elevating cortisol. High-intensity cardio on a recovery day spikes cortisol which breaks down muscle. A brisk incline walk gives circulation benefits at zero recovery cost." },
        { name:"Hip Flexor & Quad Stretch", why:"After two leg days, hip flexors are shortened and tight. Tight hip flexors limit squat depth and reduce glute activation on future training days. Consistent stretching is a direct investment in next week's performance." },
        { name:"Foam Rolling — Full Body",  why:"Myofascial release breaks up adhesions in fascia surrounding muscles, restoring full muscle length and improving joint range of motion. Time on the IT band and hamstrings directly translates to better squat depth." },
        { name:"Shoulder Mobility Circuit", why:"Heavy pressing and pulling shortens the pec minor and internal rotators over time. This circuit directly counteracts that pattern, maintaining shoulder health for years of productive training." },
        { name:"Bodyweight Yoga Flow",      why:"Yoga trains the nervous system to relax into new ranges of motion — something static stretching alone doesn't accomplish. The parasympathetic activation also prepares the body for deep, restorative sleep on Saturday night." },
      ]
    },
    exercises:[
      { name:"Incline Treadmill Walk",    sets:"1", reps:"20 min",     muscle:"Cardio",   tip:"Zone 2 only — elevates blood flow, not cortisol." },
      { name:"Hip Flexor & Quad Stretch", sets:"3", reps:"60 sec each",muscle:"Mobility", tip:"Restores squat depth and glute activation." },
      { name:"Foam Rolling — Full Body",  sets:"1", reps:"10 min",     muscle:"Mobility", tip:"Focus on IT band, hamstrings, and upper back." },
      { name:"Shoulder Mobility Circuit", sets:"2", reps:"10 each",    muscle:"Shoulders",tip:"Band pull-aparts, wall slides, arm circles." },
      { name:"Bodyweight Yoga Flow",      sets:"1", reps:"15 min",     muscle:"Mobility", tip:"Pigeon, downward dog, cat-cow." },
    ],
    recovery:{ icon:"🛁", label:"The Tank (Float)", tip:"60 min float resets the CNS. Magnesium absorption reduces muscle cramps and improves sleep quality." }
  },
  {
    label:"SUN", name:"Rest — Eat & Sleep", tag:"REST", color:muted,
    science:{
      why:"Sunday is the most important day of the program. Muscle does not grow during training — training is the stimulus; rest is where adaptation occurs. Protein synthesis peaks 24–48 hours post-training. Without adequate rest, sleep, and nutrition, you break down tissue without fully rebuilding it. Sunday is where the week's gains are either secured or lost.",
      exercises:[
        { name:"Eat 200g+ protein",    why:"Muscle protein synthesis requires a sustained supply of amino acids. Distributing protein across 5–6 meals maximizes the 'muscle full effect' — your body can only use roughly 40–50g per meal for synthesis." },
        { name:"Sleep 8–9 hours",      why:"The majority of growth hormone secretion occurs during slow-wave deep sleep. One night of poor sleep can reduce testosterone by up to 15%. Sleep is the most anabolic thing you can do — non-negotiable." },
        { name:"Drink 1 gallon water", why:"Skeletal muscle is approximately 75% water. Even mild dehydration (2% body weight) measurably reduces strength output and protein synthesis. Staying hydrated keeps cells primed for next week." },
        { name:"Meal prep",            why:"Consistency in nutrition drives 80% of body composition results. Meal prepping removes decision fatigue and ensures you hit your caloric and protein targets every day without relying on willpower." },
      ]
    },
    exercises:[
      { name:"Eat 200g+ protein",    sets:"—", reps:"All day",        muscle:"Full Body", tip:"Distribute across 5–6 meals for best absorption." },
      { name:"Sleep 8–9 hours",      sets:"—", reps:"Non-negotiable", muscle:"Full Body", tip:"Peak growth hormone releases during deep sleep." },
      { name:"Drink 1 gallon water", sets:"—", reps:"All day",        muscle:"Full Body", tip:"Muscle is 75% water — hydration = performance." },
      { name:"Meal prep",            sets:"—", reps:"2–3 hrs",        muscle:"Full Body", tip:"Removes decision fatigue. Consistency wins." },
    ],
    recovery:{ icon:"💤", label:"Full Rest", tip:"Growth happens here. Never skip rest days." }
  },
];

const domoDays = [
  {
    label:"MON", name:"Full Body Strength + Core", tag:"🔥 Fat Burn", color:DOMO_COLOR,
    science:{
      why:"Monday opens the week with full-body compound strength training — the most efficient fat-loss tool available. Compound lifts burn far more calories than isolation work, elevate your metabolism for 24–48 hours post-workout (the afterburn effect), and preserve lean muscle while in a caloric deficit. Core work at the end targets the deep abdominal muscles that create a flat, tight midsection.",
      exercises:[
        { name:"Goblet Squat",             why:"The goblet position forces an upright torso and perfect squat mechanics. Squats recruit the largest muscles in the body — quads, glutes, and hamstrings — simultaneously, making them one of the highest calorie-burning exercises and a cornerstone of metabolic training." },
        { name:"DB Romanian Deadlift",     why:"The RDL trains the posterior chain through a hip-hinge pattern. This is the movement most responsible for the lifted, rounded glute shape. It also burns significant calories because it loads the largest muscles in the body." },
        { name:"Push-Up (incline → flat)", why:"Push-ups train chest, shoulders, and triceps simultaneously while requiring core stability. Starting incline reduces load; progressing to flat increases it progressively. Builds upper body tone without requiring heavy equipment." },
        { name:"Seated Cable Row",         why:"A strong back creates an hourglass silhouette by contrast — developed lats make your waist look dramatically smaller. Rowing also corrects the forward posture from daily life which makes the midsection appear less prominent." },
        { name:"Dead Bug",                 why:"The dead bug trains the transverse abdominis — the deepest abdominal muscle that acts as a natural corset around your midsection. This is more effective for a flat belly than crunches, which only target superficial muscles." },
        { name:"Forearm Plank",            why:"Planks build endurance in the entire anterior core chain. Isometric training creates functional core density — the solid, stable midsection look rather than just surface-level crunch muscles." },
        { name:"Mountain Climbers",        why:"A dual-purpose finisher: elevates heart rate to burn additional calories while dynamically training the core with every knee drive. Ending the session with elevated heart rate maximizes total calorie burn." },
      ]
    },
    exercises:[
      { name:"Goblet Squat",             sets:"4", reps:"12–15",    muscle:"Quads",      tip:"Upright torso, full depth. Fires entire lower body." },
      { name:"DB Romanian Deadlift",     sets:"4", reps:"10–12",    muscle:"Hamstrings", tip:"Hip hinge — feel the stretch in the hamstrings." },
      { name:"Push-Up (incline → flat)", sets:"3", reps:"10–15",    muscle:"Chest",      tip:"Start on bench, progress to floor over weeks." },
      { name:"Seated Cable Row",         sets:"3", reps:"12",       muscle:"Back",       tip:"Squeeze shoulder blades — improves posture and shape." },
      { name:"Dead Bug",                 sets:"3", reps:"10 each",  muscle:"Core",       tip:"Lower back flat. Slow and deliberate every rep." },
      { name:"Forearm Plank",            sets:"3", reps:"40–60 sec",muscle:"Core",       tip:"Squeeze everything. Don't let hips sag." },
      { name:"Mountain Climbers",        sets:"3", reps:"30 sec",   muscle:"Core",       tip:"Drive knees fast — cardio and core in one." },
    ],
    recovery:{ icon:"🌡️", label:"Sauna", tip:"15 min. Reduces cortisol (the belly fat hormone) and boosts metabolism." }
  },
  {
    label:"TUE", name:"Cardio + Abs — Fat Incinerator", tag:"💧 Burn Day", color:"#00D4C8",
    science:{
      why:"Tuesday is the highest calorie-burn day. Sustained low-intensity cardio (incline walk) depletes glycogen stores, then ab-specific resistance work drives definition. Abdominal muscles must be trained with resistance — like any other muscle — to become visible. Endless bodyweight crunches don't create a toned look; progressive resistance does.",
      exercises:[
        { name:"Treadmill 12% Incline Walk", why:"A 12% incline at 3.5mph burns roughly 300–400 calories in 30 min at this body weight while being significantly easier on the joints than running. The incline also activates glutes and hamstrings, toning the lower body while burning fat." },
        { name:"Hanging Knee Raise",         why:"Hanging from a bar removes hip flexor dominance and forces the lower abs to do the work. A posterior pelvic tilt at the top is essential — without it this becomes a hip flexor exercise rather than an ab exercise." },
        { name:"Cable Crunch",               why:"Unlike bodyweight crunches, cable crunches apply progressive resistance to the rectus abdominis. Muscles only define when they're progressively overloaded. You should be adding weight to this every few weeks, just like any other exercise." },
        { name:"Russian Twist",              why:"The obliques run diagonally along the sides of the midsection. Developing them creates the hourglass taper — narrowing at the waist and framing the abs from the side. Weighted plate ensures real overload." },
        { name:"Bicycle Crunch",             why:"Research shows the bicycle crunch produces the highest rectus abdominis AND oblique activation of any bodyweight ab exercise. The rotation recruits both upper and lower abs plus the obliques in a single movement." },
        { name:"Hollow Body Hold",           why:"Trains the core as a unified rigid system — the way it actually functions. Every layer of the abdominal wall engages simultaneously, creating true midsection firmness rather than isolated muscle activation." },
        { name:"Jump Rope or Stair Climber", why:"A high-intensity cardio finisher after ab work elevates heart rate to maximize EPOC — the afterburn effect where your body continues burning calories for hours after the session ends." },
      ]
    },
    exercises:[
      { name:"Treadmill 12% Incline Walk", sets:"1", reps:"25–30 min", muscle:"Cardio",   tip:"12% grade, 3.5 mph. Burns more than running, lower impact." },
      { name:"Hanging Knee Raise",         sets:"4", reps:"15",        muscle:"Core",     tip:"Posterior pelvic tilt at top — keep abs doing the work." },
      { name:"Cable Crunch",               sets:"4", reps:"15–20",     muscle:"Core",     tip:"Add weight progressively. Treat like any other lift." },
      { name:"Russian Twist (weighted)",   sets:"3", reps:"20 total",  muscle:"Obliques", tip:"Obliques frame your waist. Use a plate for resistance." },
      { name:"Bicycle Crunch",             sets:"3", reps:"20 total",  muscle:"Obliques", tip:"Slow and deliberate — feel the rotation." },
      { name:"Hollow Body Hold",           sets:"3", reps:"30 sec",    muscle:"Core",     tip:"Lower back flat. Arms and legs extended." },
      { name:"Jump Rope or Stair Climber", sets:"1", reps:"10 min",    muscle:"Cardio",   tip:"Cardio finisher — maximizes afterburn effect." },
    ],
    recovery:{ icon:"🔥❄️", label:"Hot/Cold Plunge", tip:"Cold phase spikes norepinephrine, which activates fat cell receptors and promotes fat breakdown." }
  },
  {
    label:"WED", name:"Lower Body Sculpt — Glutes & Legs", tag:"🍑 Sculpt", color:"#F5C842",
    science:{
      why:"Wednesday is dedicated to glutes, hamstrings, and inner thighs — the most-requested areas and the most undertrained in typical programs. Every exercise here was selected based on peak EMG activation data — meaning they produce the most muscle fiber recruitment per rep. More fiber recruitment equals more toning, more shape, and faster results.",
      exercises:[
        { name:"Hip Thrust",            why:"Hip thrusts produce the highest glute activation of any exercise — over 200% MVC in research. The movement trains the glute in its fully shortened contracted position, which is what creates the 'lifted' look. 5 heavy sets makes this the anchor of the session." },
        { name:"Sumo Squat",            why:"The wide sumo stance changes squat mechanics entirely — prioritizing glutes and inner thighs over quads. Deep range of motion creates a full glute stretch at the bottom, essential for glute hypertrophy and the rounded shape." },
        { name:"Cable Kickback",        why:"The only exercise that isolates the glute through hip extension alone. Cables maintain constant resistance unlike bands that slack at the start. The 1-second squeeze at the top of each rep is where the toning work happens." },
        { name:"Lateral Band Walk",     why:"This targets the glute medius — a muscle on the side of the hip that most programs completely ignore. Developing it creates the 'side shelf' fullness that makes jeans fit properly and builds the side-view curve." },
        { name:"Leg Press (high/wide)", why:"Feet high and wide on the leg press shifts emphasis entirely to glutes and hamstrings over quads. High reps drive metabolic stress into the posterior chain — a proven hypertrophy mechanism." },
        { name:"Adductor Machine",      why:"The inner thigh adductor group is one of the most requested and most undertrained muscle groups. Direct loading through full range of motion at high reps creates the toned inner thigh look over time." },
        { name:"Standing Calf Raise",   why:"Toned calves improve the visual proportion of the entire lower leg. They make legs look complete and finished — a detail that's often overlooked but makes a significant visual difference." },
      ]
    },
    exercises:[
      { name:"Hip Thrust (barbell / smith)", sets:"5", reps:"12",            muscle:"Glutes",     tip:"Squeeze at the top every rep. Highest glute activator." },
      { name:"Sumo Squat (DB or bar)",       sets:"4", reps:"12",            muscle:"Glutes",     tip:"Wide stance, deep range — glutes and inner thighs." },
      { name:"Cable Kickback",               sets:"3", reps:"15 each",       muscle:"Glutes",     tip:"Slow and deliberate. Squeeze for 1 sec at top." },
      { name:"Lateral Band Walk",            sets:"3", reps:"20 steps each", muscle:"Glutes",     tip:"Targets glute medius — creates side-hip fullness." },
      { name:"Leg Press (feet high & wide)", sets:"4", reps:"12–15",         muscle:"Hamstrings", tip:"High foot placement = glutes and hamstrings, not quads." },
      { name:"Adductor Machine",             sets:"4", reps:"15–20",         muscle:"Quads",      tip:"Inner thigh toning — don't skip this one." },
      { name:"Standing Calf Raise",          sets:"4", reps:"20",            muscle:"Calves",     tip:"Finishing the leg shape from the ground up." },
    ],
    recovery:{ icon:"🧊", label:"Cryo Lounge", tip:"15–20 min. Reduces DOMS so you stay consistent — consistency drives results." }
  },
  {
    label:"THU", name:"Active Recovery + Core Flow", tag:"🌿 Recharge", color:"#7BE5A1",
    science:{
      why:"After three hard training days, the central nervous system is fatigued even if muscles feel okay. Training on a depleted CNS produces poor reps, increased injury risk, and reduced muscle activation. Yoga and mobility work on Thursday restore tissue length, correct postural patterns from sitting, and address the hip flexor tightness that can make the lower belly appear more prominent than it actually is.",
      exercises:[
        { name:"Yoga Flow",           why:"Yoga's parasympathetic activation directly reduces cortisol levels. Since cortisol is the primary hormone responsible for abdominal fat storage, this is genuinely a fat-loss activity. Search 'hip opening yoga' or 'yoga for weight loss' on YouTube." },
        { name:"Hip Flexor Stretch",  why:"Most people experiencing self-consciousness about their lower belly are also dealing with anterior pelvic tilt from tight hip flexors — this causes the lower abdomen to protrude. Consistent hip flexor stretching visibly reduces this within 2–3 weeks." },
        { name:"Cat-Cow + Child's Pose", why:"The lumbar spine becomes compressed after heavy lower body training. Cat-cow decompresses each vertebral segment and restores natural spinal curvature. Child's pose stretches the lats, hip flexors, and lower back simultaneously." },
        { name:"Foam Rolling",        why:"Fascia develops adhesions from training that restrict movement and reduce muscle activation. Rolling the glutes and IT band specifically will improve the quality of Wednesday's and Saturday's workouts noticeably." },
        { name:"Banded Glute Bridge", why:"Light glute bridges on recovery day serve as active rehabilitation — keeping the glute-mind connection sharp without creating new muscle damage. Maintaining this connection improves glute recruitment on all other days." },
        { name:"Side Plank",          why:"Side planks train the quadratus lumborum and obliques in a way that builds lateral spine stability and waist definition — real work with zero recovery cost, making them ideal for a recovery day." },
      ]
    },
    exercises:[
      { name:"Yoga Flow (guided)",      sets:"1", reps:"20–30 min",   muscle:"Mobility", tip:"Reduces cortisol — the #1 belly fat storage hormone." },
      { name:"Hip Flexor Stretch",      sets:"3", reps:"60 sec each", muscle:"Mobility", tip:"Tight hip flexors make the lower belly look bigger." },
      { name:"Cat-Cow + Child's Pose",  sets:"3", reps:"10 each",     muscle:"Mobility", tip:"Decompresses the spine after heavy leg days." },
      { name:"Foam Rolling (full body)",sets:"1", reps:"10 min",      muscle:"Mobility", tip:"Focus on glutes, hamstrings, and IT band." },
      { name:"Banded Glute Bridge",     sets:"3", reps:"15",          muscle:"Glutes",   tip:"Maintains glute activation without adding damage." },
      { name:"Side Plank",              sets:"2", reps:"30 sec each", muscle:"Obliques", tip:"Lateral core stability + waist definition." },
    ],
    recovery:{ icon:"🛁", label:"The Tank (Float)", tip:"Float therapy measurably reduces cortisol for 48–72 hours — directly combating abdominal fat storage." }
  },
  {
    label:"FRI", name:"Upper Body Tone — Arms, Back & Shoulders", tag:"💪 Tone", color:DOMO_COLOR,
    science:{
      why:"Friday builds the toned, defined look in the arms, shoulders, and back. Many women avoid upper body training out of fear of bulking — but without sufficient testosterone, women build lean defined muscle, not size. A developed upper body is one of the most visually impactful changes: stronger shoulders and wider lats make the waist look dramatically smaller by comparison — the hourglass effect.",
      exercises:[
        { name:"Lat Pulldown (wide grip)", why:"Wide-grip pulldowns target the outer lats — the muscles that flare out from the sides when viewed from behind. A wide developed back is the single most effective structural change for creating an hourglass silhouette." },
        { name:"Seated Cable Row",         why:"Rows build mid-back thickness and correct the forward-head rounded-shoulder posture from daily life. Better posture alone visually slims the midsection and creates the appearance of a leaner, taller frame." },
        { name:"DB Shoulder Press",        why:"Developed deltoids are the cornerstone of an athletic upper body. Capped round shoulders create width above the waist — and shoulder-to-waist ratio is one of the primary measurements associated with an hourglass figure." },
        { name:"DB Lateral Raise",         why:"Isolates the medial deltoid responsible for shoulder width. At 15–20 reps you're in the range best suited to the medial delt's fiber composition. The result over time is genuinely capped, defined shoulders." },
        { name:"Tricep Rope Pushdown",     why:"The tricep makes up 2/3 of the upper arm. Arm jiggle is almost always an underdeveloped tricep, not just excess fat. Building the tricep creates firm, defined arms that look toned in any sleeve length." },
        { name:"DB Hammer Curl",           why:"Hammer curls build the brachialis (under the bicep) and forearm density — both contributing to the lean athletic arm look. Moderate weight with full ROM creates visible tone without adding bulk." },
        { name:"Face Pull (cable)",        why:"Face pulls train the posterior delt and external rotators responsible for pulling shoulders back into proper alignment. Essential for long-term shoulder health and directly improves posture — which itself improves the overall aesthetic." },
      ]
    },
    exercises:[
      { name:"Lat Pulldown (wide grip)", sets:"4", reps:"12",    muscle:"Back",      tip:"Wide lats make the waist look smaller by contrast." },
      { name:"Seated Cable Row",         sets:"4", reps:"12",    muscle:"Back",      tip:"Pulls shoulders back — posture creates the illusion of lean." },
      { name:"DB Shoulder Press",        sets:"3", reps:"12",    muscle:"Shoulders", tip:"Shoulder width = hourglass figure." },
      { name:"DB Lateral Raise",         sets:"3", reps:"15–20", muscle:"Shoulders", tip:"Light weight, feel the burn. Don't rush these." },
      { name:"Tricep Rope Pushdown",     sets:"3", reps:"15–20", muscle:"Triceps",   tip:"2/3 of arm tone comes from the tricep." },
      { name:"DB Hammer Curl",           sets:"3", reps:"12",    muscle:"Biceps",    tip:"Lean defined arms. Full ROM, no swinging." },
      { name:"Face Pull (cable)",        sets:"3", reps:"15",    muscle:"Shoulders", tip:"Shoulder health + posture correction every week." },
    ],
    recovery:{ icon:"🌡️", label:"Sauna", tip:"20 min. Promotes lymphatic drainage and improves skin elasticity during fat loss." }
  },
  {
    label:"SAT", name:"HIIT + Abs — Weekend Burn", tag:"⚡ HIIT", color:"#F5C842",
    science:{
      why:"Saturday is the most metabolically demanding session — HIIT followed by targeted ab work. HIIT is superior to steady-state cardio for fat loss because of EPOC (excess post-exercise oxygen consumption): your body continues burning calories at an elevated rate for 12–24 hours after the session. This produces nearly double the fat loss of steady-state cardio in half the time.",
      exercises:[
        { name:"Jump Squats",   why:"The explosive concentric phase recruits fast-twitch muscle fibers not activated in regular squats. Fast-twitch fibers are metabolically expensive — they consume glycogen rapidly, driving up calorie burn during and after the session." },
        { name:"Burpees",       why:"Burpees move the entire body through full hip extension and flexion rapidly, training upper body, lower body, and cardiovascular system simultaneously. No other exercise has that combination — metabolic demand per rep is among the highest of any movement." },
        { name:"High Knees",    why:"Drive heart rate toward near-maximum while simultaneously training hip flexor strength and core stability. The hip flexors must decelerate each leg, creating eccentric loading — the most effective type for muscle fiber remodeling." },
        { name:"Box Step-Ups",  why:"The one HIIT exercise in the circuit with significant glute emphasis. Single-leg loading is far more glute-dominant than bilateral exercises. Doing them at speed keeps heart rate high while preserving the glute work from Wednesday." },
        { name:"Lying Toe Taps",why:"After HIIT your heart rate is elevated, making subsequent ab work burn more calories. Toe taps train the lower rectus abdominis — the most difficult section to develop and the last to appear as body fat drops." },
        { name:"Flutter Kicks", why:"Lower abs through hip flexion under fatigue. Pressing the lower back flat prevents hip flexor compensation and ensures the abs are actually doing the work. Three sets here creates significant burn in the lower midsection." },
        { name:"V-Up",          why:"V-ups simultaneously contract upper and lower rectus abdominis — rare in an ab exercise. By bringing shoulders and legs up at the same time, you recruit the entire length of the abdominal wall in one motion." },
      ]
    },
    exercises:[
      { name:"Jump Squats (HIIT)",  sets:"4", reps:"30s on / 20s off", muscle:"Quads",     tip:"Explosive — recruits fast-twitch fibers for max burn." },
      { name:"Burpees (HIIT)",      sets:"4", reps:"30s on / 20s off", muscle:"Full Body", tip:"Highest metabolic demand of any single exercise." },
      { name:"High Knees (HIIT)",   sets:"4", reps:"30s on / 20s off", muscle:"Cardio",    tip:"Drive knees up. Core tight the entire time." },
      { name:"Box Step-Ups (HIIT)", sets:"4", reps:"30s on / 20s off", muscle:"Glutes",    tip:"Single-leg glute emphasis at high heart rate." },
      { name:"Lying Toe Taps",      sets:"3", reps:"15",               muscle:"Core",      tip:"Lower abs — don't let feet touch the floor." },
      { name:"Flutter Kicks",       sets:"3", reps:"30 sec",           muscle:"Core",      tip:"Lower back flat. Abs doing the work, not hip flexors." },
      { name:"V-Up",                sets:"3", reps:"12",               muscle:"Core",      tip:"Trains the full length of the abdominal wall." },
    ],
    recovery:{ icon:"🔥❄️", label:"Hot/Cold Plunge", tip:"Cold plunge after HIIT spikes norepinephrine — a natural fat-burning hormone. Do this every Saturday." }
  },
  {
    label:"SUN", name:"Rest — Eat Right & Recharge", tag:"REST", color:muted,
    science:{
      why:"Sunday is the most important day of the program — and it requires nothing physical. Fat loss and muscle toning happen during recovery, not training. Skipping rest days is one of the top reasons people fail to see results: elevated cortisol from overtraining directly promotes fat storage in the abdominal region. Rest is not a reward for hard work — it is part of the hard work.",
      exercises:[
        { name:"Light walk outside",  why:"A gentle 20–30 minute walk keeps NEAT (non-exercise activity thermogenesis) elevated on your off day, burning an additional 100–150 calories without cortisol elevation. Small habits compounded daily make a measurable difference." },
        { name:"Meal prep",           why:"Nutrition accounts for roughly 80% of body composition change. Meal prepping removes the single biggest obstacle to clean eating — decision fatigue. When healthy food is already prepared and portioned, willpower isn't required." },
        { name:"Hydrate — 3 liters", why:"Adequate hydration directly affects fat metabolism. Your liver (which processes fat) requires water to function optimally. Staying hydrated also reduces water retention and bloating, making midsection progress visible faster." },
        { name:"Track food",          why:"Research consistently shows people underestimate caloric intake by 20–40% when not tracking. You don't have to track forever — 6–8 weeks builds an intuitive understanding of portions that lasts a lifetime." },
      ]
    },
    exercises:[
      { name:"Light walk outside",        sets:"—", reps:"20–30 min",  muscle:"Cardio",    tip:"NEAT calories add up — stays active without stress." },
      { name:"Meal prep",                 sets:"—", reps:"2–3 hrs",    muscle:"Full Body", tip:"The single most important habit for results." },
      { name:"Hydrate — 3 liters",        sets:"—", reps:"All day",    muscle:"Full Body", tip:"Hydration speeds fat metabolism and cuts bloating." },
      { name:"Track food (MyFitnessPal)", sets:"—", reps:"Daily habit",muscle:"Full Body", tip:"Awareness is the first step to changing habits." },
    ],
    recovery:{ icon:"💤", label:"Full Rest", tip:"Sleep 8 hrs. Poor sleep raises ghrelin (hunger) and lowers leptin (fullness) — sabotaging fat loss." }
  },
];

const sharedMoments = {
  MON: { together:true,  activity:"Train nearby — David: Squats rack | Domo: Goblet squats & cables", amenity:null },
  TUE: { together:false, activity:"Different focus days", amenity:null },
  WED: { together:false, activity:"Different focus days", amenity:"🔥❄️ Hot/Cold Plunge together after" },
  THU: { together:true,  activity:"Both recovering — go to EOS together!", amenity:"🛁 The Tank & 🧊 Cryo — do these together" },
  FRI: { together:false, activity:"Different focus days", amenity:"🌡️ Sauna session together after" },
  SAT: { together:true,  activity:"Domo does HIIT, David does active recovery — go together!", amenity:"🔥❄️ Hot/Cold Plunge together" },
  SUN: { together:true,  activity:"Rest, meal prep, and recharge together", amenity:null },
};

const dayOrder = ["MON","TUE","WED","THU","FRI","SAT","SUN"];

// ── MAIN COMPONENT ────────────────────────────────────────────────────────────
export default function CouplesWorkoutPlan() {
  const [view, setView]         = useState("couples");
  const [activeDay, setActiveDay] = useState(0);
  const [sciencePerson, setSciencePerson] = useState("david");

  const david  = davidDays[activeDay];
  const domo   = domoDays[activeDay];
  const shared = sharedMoments[dayOrder[activeDay]];
  const sciDay = sciencePerson === "david" ? david : domo;
  const sciColor = sciencePerson === "david" ? DAVID_COLOR : DOMO_COLOR;

  return (
    <div style={{ fontFamily:"'DM Sans','Segoe UI',sans-serif", background:dark, color:"#fff", minHeight:"100vh", maxWidth:960, margin:"0 auto", paddingBottom:60 }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,600;9..40,700;9..40,800&family=Syne:wght@700;800&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#111} ::-webkit-scrollbar-thumb{background:#333;border-radius:2px}
        @keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}} .fade{animation:fadeIn .3s ease}
        .pill:hover{transform:translateY(-2px);transition:.2s}
        .ex-row:hover{background:#1c1c1e!important}
        button{font-family:inherit}
      `}</style>

      {/* ── HEADER ── */}
      <div style={{ background:"#0a0a0c", borderBottom:`1px solid #1e1e22`, padding:"28px 24px 20px", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", top:-80, left:-40, width:260, height:260, borderRadius:"50%", background:`radial-gradient(circle,${DAVID_COLOR}12 0%,transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ position:"absolute", top:-80, right:-40, width:260, height:260, borderRadius:"50%", background:`radial-gradient(circle,${DOMO_COLOR}12 0%,transparent 70%)`, pointerEvents:"none" }} />
        <div style={{ position:"relative", textAlign:"center" }}>
          <h1 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(28px,6vw,52px)", fontWeight:800, lineHeight:1, letterSpacing:-1 }}>
            <span style={{ color:DAVID_COLOR }}>David</span>{" & "}<span style={{ color:DOMO_COLOR }}>Domo</span>
          </h1>
          <p style={{ color:"#555", fontSize:14, marginTop:8 }}>Synced 7-Day Training Program · Built for Two</p>
        </div>

        {/* View tabs */}
        <div style={{ display:"flex", justifyContent:"center", gap:6, marginTop:20 }}>
          {[["couples","💑 Couples"],["david","💪 David"],["domo","🌸 Domo"],["science","🔬 Science"]].map(([key, label]) => {
            const active = view === key;
            const bg = key==="david" ? DAVID_COLOR : key==="domo" ? DOMO_COLOR : key==="science" ? "#2a2a3e" : SHARED_COLOR;
            return (
              <button key={key} onClick={() => setView(key)} style={{
                background: active ? bg : "#1a1a1e",
                color: active ? (key==="david" ? dark : "#fff") : "#666",
                border: `1px solid ${active ? (key==="science"?"#4a4a6e":bg) : "#2a2a2e"}`,
                borderRadius:20, padding:"8px 18px", fontSize:13, fontWeight:700,
                cursor:"pointer", transition:"all .2s", opacity: active ? 1 : 0.7,
              }}>{label}</button>
            );
          })}
        </div>

        {/* Day pills */}
        <div style={{ display:"flex", justifyContent:"center", gap:5, marginTop:16, flexWrap:"wrap" }}>
          {dayOrder.map((d, i) => {
            const isActive = activeDay === i;
            const s = sharedMoments[d];
            return (
              <button key={d} className="pill" onClick={() => setActiveDay(i)} style={{
                background: isActive ? SHARED_COLOR : "#161618",
                color: isActive ? "#fff" : "#777",
                border: `1px solid ${isActive ? SHARED_COLOR : "#2a2a2e"}`,
                borderRadius:20, padding:"6px 14px", fontSize:12, fontWeight:700,
                cursor:"pointer", transition:".2s", position:"relative",
              }}>
                {d}
                {s.together && <span style={{ position:"absolute", top:-4, right:-4, width:8, height:8, borderRadius:"50%", background:DOMO_COLOR, border:`1px solid ${dark}` }} />}
              </button>
            );
          })}
        </div>
        <p style={{ textAlign:"center", color:"#444", fontSize:11, marginTop:6 }}>
          <span style={{ display:"inline-block", width:7, height:7, borderRadius:"50%", background:DOMO_COLOR, marginRight:4, verticalAlign:"middle" }} />
          Pink dot = great day to go together
        </p>
      </div>

      {/* ── COUPLES VIEW ── */}
      {view === "couples" && (
        <div className="fade" style={{ padding:16 }}>
          <div style={{ background: shared.together ? "#12101e" : "#111", border:`1px solid ${shared.together ? SHARED_COLOR+"44" : "#222"}`, borderRadius:14, padding:"16px 20px", marginBottom:14, display:"flex", gap:14, alignItems:"center" }}>
            <div style={{ fontSize:32 }}>{shared.together ? "💑" : "🏋️"}</div>
            <div>
              <div style={{ fontWeight:700, fontSize:15, color: shared.together ? SHARED_COLOR : "#888", marginBottom:4 }}>
                {shared.together ? "Go Together Today!" : "Solo Focus Day"}
              </div>
              <div style={{ color:"#777", fontSize:13, lineHeight:1.5 }}>{shared.activity}</div>
              {shared.amenity && <div style={{ marginTop:6, color:"#aaa", fontSize:13 }}>🏊 <strong>Together at EOS:</strong> {shared.amenity}</div>}
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:10 }}>
            {[{person: david, color: DAVID_COLOR, label:"💪 David"}, {person: domo, color: DOMO_COLOR, label:"🌸 Domo"}].map(({person, color, label}) => (
              <div key={label}>
                <div style={{ background:card, border:`1px solid ${cardBorder}`, borderTop:`3px solid ${person.color}`, borderRadius:14, padding:"14px 16px", marginBottom:10 }}>
                  <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:15, color, marginBottom:2 }}>{label}</div>
                  <div style={{ fontWeight:700, fontSize:"clamp(11px,1.8vw,14px)", color:"#ddd", lineHeight:1.3, marginBottom:6 }}>{person.name}</div>
                  <span style={{ background:person.color, color:person.color==="#F5C842"||person.color===DAVID_COLOR?dark:"#fff", fontSize:9, fontWeight:800, letterSpacing:1.5, padding:"2px 10px", borderRadius:20 }}>{person.tag}</span>
                </div>
                <div style={{ background:card, border:`1px solid ${cardBorder}`, borderRadius:14, overflow:"hidden" }}>
                  {person.exercises.map((ex, i) => <ExerciseRow key={i} ex={ex} accentColor={person.color} compact />)}
                </div>
                <div style={{ background:"#0f0f11", border:`1px solid ${cardBorder}`, borderRadius:10, padding:"12px 14px", marginTop:10, display:"flex", gap:10 }}>
                  <span style={{ fontSize:20 }}>{person.recovery.icon}</span>
                  <div>
                    <div style={{ color:person.color, fontWeight:700, fontSize:12, marginBottom:2 }}>{person.recovery.label}</div>
                    <div style={{ color:"#666", fontSize:11, lineHeight:1.4 }}>{person.recovery.tip}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Weekly Sync Map */}
          <div style={{ background:card, border:`1px solid ${cardBorder}`, borderRadius:14, padding:"18px 20px", marginTop:14 }}>
            <div style={{ fontFamily:"'Syne',sans-serif", fontWeight:800, fontSize:16, marginBottom:14, color:SHARED_COLOR }}>📅 Weekly Sync Map</div>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(7,1fr)", gap:6 }}>
              {dayOrder.map((d) => {
                const s = sharedMoments[d];
                return (
                  <div key={d} style={{ background: s.together ? "#12101e" : "#111", border:`1px solid ${s.together ? SHARED_COLOR+"33" : "#1e1e22"}`, borderRadius:10, padding:"10px 6px", textAlign:"center" }}>
                    <div style={{ fontWeight:800, fontSize:12, color: s.together ? SHARED_COLOR : "#555", marginBottom:4 }}>{d}</div>
                    <div style={{ fontSize:16 }}>{s.together ? "💑" : "⚡"}</div>
                    <div style={{ color:"#555", fontSize:9, marginTop:4 }}>{s.together ? "Together" : "Solo"}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── DAVID / DOMO SOLO VIEWS ── */}
      {(view === "david" || view === "domo") && (() => {
        const person = view === "david" ? david : domo;
        const color  = view === "david" ? DAVID_COLOR : DOMO_COLOR;
        const name   = view === "david" ? "DAVID" : "DOMO";
        return (
          <div className="fade" style={{ padding:16 }}>
            <div style={{ background:card, border:`1px solid ${cardBorder}`, borderTop:`3px solid ${color}`, borderRadius:14, padding:"20px 22px", marginBottom:12 }}>
              <div style={{ color, fontSize:11, fontWeight:700, letterSpacing:3, marginBottom:8 }}>{name}'S PLAN · {dayOrder[activeDay]}</div>
              <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(20px,4vw,30px)", fontWeight:800, lineHeight:1.1, marginBottom:8 }}>{person.name}</h2>
              <span style={{ background:person.color, color:person.color===DAVID_COLOR||person.color==="#F5C842"?dark:"#fff", fontSize:10, fontWeight:800, letterSpacing:2, padding:"3px 12px", borderRadius:20 }}>{person.tag}</span>
            </div>
            <div style={{ background:card, border:`1px solid ${cardBorder}`, borderRadius:14, overflow:"hidden", marginBottom:12 }}>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 55px 90px", background:"#111", padding:"10px 18px", borderBottom:`1px solid #1e1e1e` }}>
                {["Exercise & Muscle","Sets","Reps"].map(h => (
                  <div key={h} style={{ color:muted, fontSize:10, fontWeight:700, letterSpacing:2, textAlign:h==="Exercise & Muscle"?"left":"center" }}>{h}</div>
                ))}
              </div>
              {person.exercises.map((ex, i) => <ExerciseRow key={i} ex={ex} accentColor={person.color} />)}
            </div>
            <div style={{ background:"#0f0f11", border:`1px solid #222`, borderRadius:12, padding:"16px 18px", display:"flex", gap:14, alignItems:"center" }}>
              <div style={{ fontSize:32 }}>{person.recovery.icon}</div>
              <div>
                <div style={{ color, fontWeight:800, fontSize:15 }}>{person.recovery.label}</div>
                <div style={{ color:"#777", fontSize:13, marginTop:4, lineHeight:1.5 }}>{person.recovery.tip}</div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ── SCIENCE TAB ── */}
      {view === "science" && (
        <div className="fade" style={{ padding:16 }}>
          {/* Person toggle */}
          <div style={{ display:"flex", gap:6, marginBottom:16 }}>
            {[["david","💪 David",DAVID_COLOR],["domo","🌸 Domo",DOMO_COLOR]].map(([key,label,col]) => (
              <button key={key} onClick={() => setSciencePerson(key)} style={{
                background: sciencePerson===key ? col : "#1a1a1e",
                color: sciencePerson===key ? (key==="david"?dark:"#fff") : "#666",
                border:`1px solid ${sciencePerson===key ? col : "#2a2a2e"}`,
                borderRadius:20, padding:"8px 20px", fontSize:13, fontWeight:700,
                cursor:"pointer", transition:"all .2s",
              }}>{label}</button>
            ))}
          </div>

          {/* Day reason */}
          <div style={{ background:card, border:`1px solid ${cardBorder}`, borderTop:`3px solid ${sciColor}`, borderRadius:14, padding:"20px 22px", marginBottom:14 }}>
            <div style={{ color:sciColor, fontSize:11, fontWeight:700, letterSpacing:3, marginBottom:8 }}>WHY THIS DAY · {dayOrder[activeDay]}</div>
            <h2 style={{ fontFamily:"'Syne',sans-serif", fontSize:"clamp(18px,3vw,26px)", fontWeight:800, lineHeight:1.1, marginBottom:12 }}>{sciDay.name}</h2>
            <p style={{ color:"#999", fontSize:13, lineHeight:1.8 }}>{sciDay.science.why}</p>
          </div>

          {/* Per-exercise breakdown */}
          <div style={{ background:card, border:`1px solid ${cardBorder}`, borderRadius:14, overflow:"hidden" }}>
            <div style={{ background:"#111", padding:"12px 20px", borderBottom:`1px solid #1e1e1e` }}>
              <div style={{ color:muted, fontSize:10, fontWeight:700, letterSpacing:3 }}>WHY EACH EXERCISE</div>
            </div>
            {sciDay.science.exercises.map((ex, i) => (
              <div key={i} style={{ padding:"16px 20px", borderBottom: i < sciDay.science.exercises.length-1 ? `1px solid #1a1a1c` : "none" }}>
                <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:8, flexWrap:"wrap" }}>
                  <span style={{ color:"#fff", fontWeight:700, fontSize:14 }}>{ex.name}</span>
                  {sciDay.exercises[i] && <MuscleTag label={sciDay.exercises[i].muscle} />}
                </div>
                <p style={{ color:"#888", fontSize:13, lineHeight:1.7 }}>{ex.why}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign:"center", padding:"24px 16px 0", borderTop:`1px solid #1a1a1a`, marginTop:20 }}>
        <p style={{ color:"#333", fontSize:12 }}>
          <span style={{ color:DAVID_COLOR }}>David</span>
          <span style={{ color:"#444" }}> & </span>
          <span style={{ color:DOMO_COLOR }}>Domo</span>
          <span style={{ color:"#333" }}> · EOS Fitness · Couples Program 🏋️‍♂️💑🏋️‍♀️</span>
        </p>
      </div>
    </div>
  );
}