// Source: https://github.com/yukaseike/cs81-module4b-mydataexplorer

// Predictions before coding:
// - Most screen time: I predict Wednesday, because that's my heaviest class + homework day
// - Best focus day: I predict Saturday, since I'm more rested and less rushed
// - Caffeine and focus: I predict more caffeine means better focus

let weekData = [
  { day: "Monday", sleepHours: 6.5, screenTime: 7, mood: "tired", caffeineIntake: 2, focusLevel: 5 },
  { day: "Tuesday", sleepHours: 7, screenTime: 6, mood: "focused", caffeineIntake: 1, focusLevel: 7 },
  { day: "Wednesday", sleepHours: 6, screenTime: 8, mood: "stressed", caffeineIntake: 3, focusLevel: 4 },
  { day: "Thursday", sleepHours: 7.5, screenTime: 5, mood: "calm", caffeineIntake: 1, focusLevel: 8 },
  { day: "Friday", sleepHours: 6, screenTime: 6.5, mood: "tired", caffeineIntake: 2, focusLevel: 5 },
  { day: "Saturday", sleepHours: 8, screenTime: 4, mood: "relaxed", caffeineIntake: 0, focusLevel: 9 },
  { day: "Sunday", sleepHours: 8.5, screenTime: 3, mood: "productive", caffeineIntake: 1, focusLevel: 8 }
];

function findHighestScreenTime() {
  let highest = weekData[0];
  for (let day of weekData) {
    if (day.screenTime > highest.screenTime) {
      highest = day;
    }
  }
  console.log("Most screen time: " + highest.day + " (" + highest.screenTime + " hrs)");
}

function averageSleep() {
  let total = 0;
  for (let day of weekData) {
    total += day.sleepHours;
  }
  let avg = total / weekData.length;
  console.log("Average sleep: " + avg.toFixed(1) + " hrs");
}

// Note: since each day has a unique mood this week, this just returns
// whichever mood appears first in the loop rather than a true "most frequent"
function mostFrequentMood() {
  let moodCounts = {};
  for (let day of weekData) {
    moodCounts[day.mood] = (moodCounts[day.mood] || 0) + 1;
  }

  let topMood = null;
  let topCount = 0;
  for (let mood in moodCounts) {
    if (moodCounts[mood] > topCount) {
      topMood = mood;
      topCount = moodCounts[mood];
    }
  }
  console.log('Most frequent mood: "' + topMood + '"');
}

function correlateCaffeineToFocus() {
  let highCaffeineDays = weekData.filter(day => day.caffeineIntake >= 2);
  let lowCaffeineDays = weekData.filter(day => day.caffeineIntake < 2);

  let avg = arr => arr.reduce((sum, day) => sum + day.focusLevel, 0) / arr.length;

  let highAvgFocus = avg(highCaffeineDays);
  let lowAvgFocus = avg(lowCaffeineDays);

  console.log("Does more caffeine mean better focus? → " + (highAvgFocus > lowAvgFocus ? "Yes!" : "Nope!"));
}

console.log("Analyzing " + "Yuka" + "'s Data Journal...\n");
findHighestScreenTime();
averageSleep();
mostFrequentMood();
correlateCaffeineToFocus();

console.log("\nReflection:");
console.log("I expected more caffeine to mean better focus, but my highest-focus days actually had the lowest caffeine intake.");