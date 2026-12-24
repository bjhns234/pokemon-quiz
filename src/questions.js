// questions module, split from index.html. Behavior is unchanged.
import { CHEERS, CHEER_RATE, RECENT_WINDOW, SUBJECT_WEIGHTS, SUBJ_MIX, SUBS, TYPED_MIN_LEVEL, activeSubject, enabledSubjects } from './constants.js';
import { lastSubject, setLastSubject, setSubjectBag, st, subjectBag } from './state.js';

export const QB={
math:{
1:[
  ["What is 1 + 2?",["1","2","3","4"],2,"Adding star!","Start at 1, count up 2!"],
  ["{P} has 2 berries. Gets 3 more. How many total?",["3","4","5","6"],2,"Math champion!","Hold up 2 fingers, then 3 more. How many fingers in all?"],
  ["What is 4 + 1?",["3","4","5","6"],2,"Number genius!","Count up 1 from 4!"],
  ["Which 3D shape looks like a globe?",["Cube","Sphere","Cylinder","Cone"],1,"3D shape star!","Which shape is round all over, like a ball?"],
  ["What is 5 - 1?",["2","3","4","5"],2,"Subtraction star!","Take away 1 from 5!"],
  ["{P} has 3 Poke Balls. Catches 2 more. How many now?",["3","4","5","6"],2,"Pokemon counter!","Say 3, then count 2 more on your fingers."],
  ["What is 2 + 2?",["2","3","4","5"],2,"Doubles expert!","Hold up 2 fingers on each hand. Count them all!"],
  ["What number comes after 3?",["2","3","4","5"],2,"Number order ace!","Count from 1 out loud and stop right after 3."],
  ["Which is LESS — 8 or 1?",["8","1","Same","Both"],1,"Smart comparing!","Count out loud from the start. The number you say first is less."],
  ["What is 1 + 1?",["1","2","3","4"],1,"Doubles champ!","One finger on each hand. Put them together and count!"],
  ["Which 3D shape looks like a soup can?",["Cube","Sphere","Cylinder","Cone"],2,"Shape detective!","Which shape has a flat circle on the top and the bottom?"],
  ["Which is MORE — 5 or 3?",["3","5","Same","Both"],1,"Great comparing!","Count out loud from the start. The number you say later is more."],
  ["What is 4 - 2?",["0","1","2","3"],2,"Subtraction champ!","Count back 2 from 4!"],
  ["What number comes after 5?",["4","5","6","7"],2,"Counting star!","Count from 1 out loud and stop right after 5."],
  ["{P} had 4 apples. Eats 1. How many left?",["2","3","4","5"],1,"Smart subtract!","Hold up 4 fingers. Fold 1 down. How many are still up?"],
  ["What shape has 3 sides?",["Circle","Square","Triangle","Rectangle"],2,"Shape detective!","Tri- means three, like a tricycle has 3 wheels!"],
  ["What shape is a whole pizza?",["Triangle","Circle","Square","Rectangle"],1,"Shape genius!","A whole pizza is round with no corners!"],
  ["Which 3D shape has a pointy top and a round bottom?",["Cube","Sphere","Cylinder","Cone"],3,"3D genius!","Which shape comes to a point at the top?"],
  ["What is 5 - 2?",["1","2","3","4"],2,"Subtraction star!","Count back 2 from 5!"],
  ["What number comes before 4?",["2","3","4","5"],1,"Number order!","Say the numbers in order and stop just before 4."],
  ["Which 3D shape looks like a gift box?",["Cube","Sphere","Cylinder","Cone"],0,"Shape explorer!","Which shape has six flat square sides?"],
  ["A square has how many sides?",["2","3","4","5"],2,"Shape explorer!","Count the sides of a square!"],
  ["Which is the LONGEST?",["Toothbrush","School bus","Pencil","Crayon"],1,"Measurement star!","Which one would stretch the furthest?"],
  ["What number comes after 7?",["6","7","8","9"],2,"Counting ace!","Count from 1 out loud and stop right after 7."],
  ["What is 3 - 1?",["1","2","3","4"],1,"Subtraction ace!","Take away 1 from 3!"],
  ["Which is HEAVIER — a rock or a feather?",["A feather","A rock","They weigh the same","Can't tell"],1,"Weight detective!","Which one would push your hand down more?"],
  ["What is 5 + 0?",["3","4","5","6"],2,"Zero hero!","Adding zero doesn't change the number!"],
  ["How many fingers on one hand?",["3","4","5","6"],2,"Body counter!","Hold up one hand and count!"],
  ["What is 4 - 4?",["0","1","2","3"],0,"Zero genius!","Hold up 4 fingers, then fold all 4 down. What is left?"],
  ["{P} had 5 berries and ate 3. How many left?",["1","2","3","4"],1,"Berry counter!","Hold up 5 fingers. Fold 3 down. Count the ones still up."],
  ["Which is MORE — 1 or 6?",["1","6","Same","Both"],1,"Comparing champ!","Count out loud from the start. The number you say later is more."],
  ["What number comes after 9?",["8","9","10","11"],2,"Big counter!","Count from 1 out loud and stop right after 9."],
  ["Which holds the MOST water?",["Teaspoon","Bathtub","Mug","Paper cup"],1,"Capacity star!","Which container is the biggest?"],
  ["What is 5 - 3?",["1","2","3","4"],1,"Subtraction genius!","Count back 3 from 5!"],
  ["{P} needs 10 berries but only has 6. How many more does it need?",["2","3","4","5"],2,"Make 10!","Hold up 6 fingers. How many fingers are still down?"],
  ["A circle has how many corners?",["0","1","2","4"],0,"Shape detective!","Does a circle have any pointy corners?"],
  ["Which is LESS — 7 or 3?",["7","3","Same","Both"],1,"Comparing star!","Count out loud from the start. The number you say first is less."],
  ["What number comes before 8?",["6","7","8","9"],1,"Counting back!","Count: 6, ___, 8!"],
  ["{P} had 4 cookies and got 1 more. How many total?",["3","4","5","6"],2,"Cookie counter!","One more than 4 is the next number you say when you count."],
  ["What is 2 - 1?",["0","1","2","3"],1,"Tiny subtract!","Take 1 away from 2!"],
  ["How many wheels does a tricycle have?",["2","3","4","5"],1,"Wheel counter!","A tricycle has one wheel more than a bicycle. Count them!"],
  ["What number goes with 4 to make 10?",["4","5","6","7"],2,"Number bonds!","Hold up 4 fingers. How many fingers are still down?"],
  ["What number is between 2 and 4?",["1","2","3","5"],2,"Number detective!","What comes after 2 but before 4?"],
  ["What is 1 + 3?",["2","3","4","5"],2,"Adding ace!","Count up 3 from 1!"],
  ["Count by 10s: 10, ___",["15","18","20","25"],2,"Tens counter!","What comes after 10 when counting by 10s?"],
  ["What is 3 - 2?",["0","1","2","3"],1,"Careful subtract!","Count back 2 from 3!"],
  ["{P} picked 2 flowers, then 2 more. How many flowers?",["2","3","4","5"],2,"Flower counter!","2 flowers in each hand. Count them all!"],
  ["What number comes before 6?",["4","5","6","7"],1,"Order expert!","Count: 4, ___, 6!"],
  ["What is 5 - 0?",["3","4","5","6"],2,"Zero subtract!","Taking away 0 keeps the number!"],
  ["Which of these does NOT belong — cat, dog, bird, or rock?",["Cat","Dog","Bird","Rock"],3,"Sorting star!","Three of these are animals — which one is NOT an animal?"],
  ["Start at 16 and count up 2. What number does {P} reach?",["16","17","18","19"],2,"Count on!","Start at 16 and count up two steps, one at a time."],
  ["What is 2 + 1?",["1","2","3","4"],2,"Adding star!","Start at 2 and count up 1."],
  ["What is 3 + 1?",["2","3","4","5"],2,"Adding ace!","One more than 3 is the next number you say."],
  ["What is 1 + 4?",["3","4","5","6"],2,"Adding champ!","Start at 1 and count up 4."],
  ["What is 2 + 3?",["3","4","5","6"],2,"Adding genius!","Hold up 2 fingers, then 3 more. Count them all."],
  ["What is 0 + 5?",["3","4","5","6"],2,"Zero hero!","Adding zero does not change the number."],
  ["What is 4 + 0?",["2","3","4","5"],2,"Zero champ!","Adding zero does not change the number."],
  ["What is 3 + 2?",["3","4","5","6"],2,"Adding star!","Start at 3 and count up 2."],
  ["What is 5 - 4?",["0","1","2","3"],1,"Subtraction star!","Count back 4 from 5."],
  ["What is 4 - 3?",["0","1","2","3"],1,"Subtraction ace!","Count back 3 from 4."],
  ["What is 3 - 3?",["0","1","2","3"],0,"Zero genius!","Hold up 3 fingers, then fold all of them down."],
  ["What is 4 - 1?",["1","2","3","4"],2,"Tiny subtract!","Take 1 away from 4."],
  ["What is 2 - 2?",["0","1","2","3"],0,"Zero champ!","Hold up 2 fingers, then fold both down."],
  ["What is 1 + 0?",["0","1","2","3"],1,"Zero hero!","Adding zero does not change the number."],
  ["What number comes after 1?",["1","2","3","4"],1,"Counting star!","Count from 1 out loud and stop right after 1."],
  ["What number comes after 2?",["1","2","3","4"],2,"Counting ace!","Count: 1, 2, and then what?"],
  ["What number comes after 4?",["3","4","5","6"],2,"Number order!","Count from 1 out loud and stop right after 4."],
  ["What number comes after 6?",["5","6","7","8"],2,"Counting star!","Count: 5, 6, and then what?"],
  ["What number comes after 8?",["7","8","9","10"],2,"Big counter!","Count from 1 out loud and stop right after 8."],
  ["What number comes before 2?",["1","2","3","4"],0,"Number order!","Say the numbers in order and stop just before 2."],
  ["What number comes before 3?",["1","2","3","4"],1,"Counting back!","Count: 1, ___, 3."],
  ["What number comes before 5?",["3","4","5","6"],1,"Order expert!","Count: 3, ___, 5."],
  ["What number comes before 7?",["5","6","7","8"],1,"Counting back!","Count: 5, ___, 7."],
  ["What number comes before 9?",["7","8","9","10"],1,"Number order!","Count: 7, ___, 9."],
  ["What number comes before 10?",["8","9","10","11"],1,"Counting back!","Ten comes right after this number."],
  ["Which is MORE — 2 or 4?",["2","4","Same","Both"],1,"Great comparing!","Count out loud from the start. The number you say later is more."],
  ["Which is MORE — 9 or 3?",["3","9","Same","Both"],1,"Comparing champ!","Count out loud from the start. The number you say later is more."],
  ["Which is LESS — 6 or 2?",["6","2","Same","Both"],1,"Smart comparing!","Count out loud from the start. The number you say first is less."],
  ["Which is LESS — 4 or 10?",["4","10","Same","Both"],0,"Comparing star!","Count out loud from the start. The number you say first is less."],
  ["What number is between 4 and 6?",["3","4","5","7"],2,"Number detective!","What comes after 4 but before 6?"],
  ["What number is between 5 and 7?",["4","5","6","8"],2,"Number detective!","What comes after 5 but before 7?"],
  ["What number is between 8 and 10?",["7","8","9","10"],2,"Number order!","What comes after 8 but before 10?"],
  ["{P} has 1 berry. Gets 2 more. How many total?",["1","2","3","4"],2,"Berry counter!","One berry, then two more. Count them all."],
  ["{P} had 3 cookies and ate 2. How many left?",["0","1","2","3"],1,"Cookie counter!","Hold up 3 fingers. Fold 2 down. How many are still up?"],
  ["{P} has 4 stickers. Gives 1 away. How many left?",["2","3","4","5"],1,"Sharing superstar!","Hold up 4 fingers. Fold 1 down."],
  ["How many wheels does a bicycle have?",["1","2","3","4"],1,"Wheel counter!","A bicycle has one wheel fewer than a tricycle."],
  ["How many wheels does a car have?",["2","3","4","6"],2,"Wheel counter!","Count the wheels: two in front and two in the back."],
  ["How many corners does a triangle have?",["2","3","4","5"],1,"Shape explorer!","Count the pointy corners."],
  ["How many sides does a rectangle have?",["2","3","4","5"],2,"Shape star!","A door has this many sides. Count them."],
  ["What shape is a wheel?",["Triangle","Square","Circle","Rectangle"],2,"Shape genius!","A wheel is round and rolls. It has no corners."],
  ["What shape has 4 sides that are all the same length?",["Circle","Triangle","Rectangle","Square"],3,"Shape detective!","All 4 sides match, like a cracker."],
],
2:[
  ["{P} has 4 berries. It finds 3 more. How many total?",["5","6","7","8"],2,"Math wizard!","Say 4 in your head, then count 3 more on your fingers."],
  ["There are 8 Poke Balls. {P} uses 3. How many left?",["4","5","6","7"],1,"Awesome subtraction!","Start at 8 and count back 3, one number for each Poke Ball used."],
  ["{P} took 5 steps forward, then 5 more steps. How many steps total?",["8","9","10","11"],2,"Perfect adding!","5 fingers on one hand and 5 on the other. How many fingers do you have?"],
  ["Which is MORE — 7 or 4?",["4","7","Same","Both"],1,"Great comparing!","Count out loud from the start. The number you say later is more."],
  ["{P} scored 6 goals, then 4 more. How many goals total?",["8","9","10","11"],2,"Goal scorer!","6 and 4 make a ten pair! Hold up 6 fingers. How many are down?"],
  ["10 Pokemon are playing. 3 go home. How many stay?",["5","6","7","8"],2,"Brilliant!","Hold up all 10 fingers, then fold 3 down."],
  ["{P} has 9 stickers. Gives away 4. How many left?",["4","5","6","7"],1,"Sharing superstar!","Hold up 9 fingers and fold 4 down."],
  ["What is 3 + 6?",["7","8","9","10"],2,"Number genius!","Start with the bigger number, 6, and count up 3."],
  ["{P} found coins: 2 + 2 + 2. How many coins?",["4","5","6","7"],2,"Great adding!","Skip count by 2s: one jump for each group of 2."],
  ["Which is LESS — 8 or 5?",["8","5","Same","Both"],1,"Smart comparing!","Count out loud from the start. The number you say first is less."],
  ["{P} has 7 berries and finds 5 more. How many total?",["10","11","12","13"],2,"Adding star!","Make 10 first: 7 + 3 = 10. Then add the 2 that are left."],
  ["What is 6 + 7?",["11","12","13","14"],2,"Adding champ!","Make 10 first: 7 + 3 = 10. Then add the 3 that are left."],
  ["What is 14 - 6?",["6","7","8","9"],2,"Subtraction wizard!","Take 4 to get down to 10. Then take 2 more."],
  ["Count by 2s: 2, 4, 6, 8, ___",["9","10","11","12"],1,"Skip counting star!","Add 2 to the last number. Count up 2 on your fingers."],
  ["Which is MORE — 15 or 9?",["9","15","Same","Both"],1,"Comparing ace!","A two-digit number is always bigger than a one-digit number!"],
  ["{P} had 11 berries and ate 3. How many left?",["6","7","8","9"],2,"Subtraction champ!","Take 1 to get down to 10. Then take 2 more."],
  ["Count by 5s: 5, 10, ___",["13","14","15","16"],2,"Skip counter!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["What is 8 + 8?",["14","15","16","17"],2,"Doubles master!","Make 10 first: 8 + 2 = 10. Then add the 6 that are left."],
  ["How many tens are in the number 20?",["1","2","3","4"],1,"Place value star!","20 = ___ tens and 0 ones!"],
  ["What is 15 - 7?",["6","7","8","9"],2,"Subtraction ace!","Take 5 to get down to 10. Then take 2 more."],
  ["{P} ran 6 laps then 8 more. How many laps total?",["12","13","14","15"],2,"Running counter!","Make 10 first: 8 + 2 = 10. Then add the 4 that are left."],
  ["Count by 2s: 8, 10, 12, ___",["13","14","15","16"],1,"Pattern wizard!","Add 2 to the last number. Count up 2 on your fingers."],
  ["Which is LESS — 17 or 12?",["17","12","Same","Both"],1,"Comparing expert!","Both have 1 ten. Look at the ones: 7 or 2. Which is less?"],
  ["What is 9 + 7?",["14","15","16","17"],2,"Big adder!","Make 10 first: 9 + 1 = 10. Then add the 6 that are left."],
  ["How many ones are in the number 13?",["1","2","3","4"],2,"Place value ace!","13 = 1 ten and ___ ones!"],
  ["{P} scored 12 points then 5 more. How many total?",["15","16","17","18"],2,"Score counter!","Keep the ten. Add just the ones: 2 + 5."],
  ["What is 11 - 4?",["5","6","7","8"],2,"Careful subtract!","Take 1 to get down to 10. Then take 3 more."],
  ["Count by 5s: 10, 15, 20, ___",["23","24","25","26"],2,"Skip master!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["Which is MORE — 18 or 11?",["11","18","Same","Both"],1,"Comparing star!","Both have 1 ten. Look at the ones: 8 or 1. Which is more?"],
  ["What is 7 + 8?",["13","14","15","16"],2,"Adding wizard!","Make 10 first: 8 + 2 = 10. Then add the 5 that are left."],
  ["{P} had 16 stickers and gave 7 away. How many left?",["7","8","9","10"],2,"Generous subtract!","Take 6 to get down to 10. Then take 1 more."],
  ["How many tens are in the number 30?",["1","2","3","4"],2,"Tens expert!","Count by 10s until you reach 30. How many jumps did you make?"],
  ["What is 13 - 5?",["6","7","8","9"],2,"Subtraction star!","Take 3 to get down to 10. Then take 2 more."],
  ["Count by 2s: 12, 14, 16, ___",["17","18","19","20"],1,"Pattern champ!","Add 2 to the last number. Count up 2 on your fingers."],
  ["{P} found 9 + 9 coins. How many total?",["16","17","18","19"],2,"Coin counter!","Make 10 first: 9 + 1 = 10. Then add the 8 that are left."],
  ["Which is LESS — 14 or 19?",["19","14","Same","Both"],1,"Comparing wizard!","Both have 1 ten. Look at the ones: 4 or 9. Which is less?"],
  ["What is 10 + 8?",["16","17","18","19"],2,"Teen numbers!","10 + 8 is one ten and 8 ones. How do you write that?"],
  ["How many ones are in the number 17?",["5","6","7","8"],2,"Place value champ!","17 = 1 ten and ___ ones!"],
  ["{P} had 20 berries and ate 6. How many left?",["12","13","14","15"],2,"Berry subtract!","Take the 6 from one ten: 10 - 6 = 4. The other ten is still there!"],
  ["Count by 5s: 20, 25, ___",["28","29","30","31"],2,"Skip star!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["What is 6 + 9?",["13","14","15","16"],2,"Adding genius!","Make 10 first: 9 + 1 = 10. Then add the 5 that are left."],
  ["Which is MORE — 13 or 8?",["8","13","Same","Both"],1,"Number champ!","A two-digit number is always bigger than a one-digit number!"],
  ["What is 18 - 9?",["7","8","9","10"],2,"Subtraction genius!","Take 8 to get down to 10. Then take 1 more."],
  ["{P} scored 8 + 7 points. How many total?",["13","14","15","16"],2,"Score adder!","Make 10 first: 8 + 2 = 10. Then add the 5 that are left."],
  ["How many tens are in the number 10?",["0","1","2","3"],1,"Place value star!","Count by 10s until you reach 10. How many jumps did you make?"],
  ["What is 12 - 4?",["6","7","8","9"],2,"Careful subtract!","Take 2 to get down to 10. Then take 2 more."],
  ["Count by 2s: 4, 6, 8, 10, ___",["11","12","13","14"],1,"Skip wizard!","Add 2 to the last number. Count up 2 on your fingers."],
  ["{P} caught 9 Pokemon in the morning and 8 at night. How many total?",["15","16","17","18"],2,"Pokemon counter!","Make 10 first: 9 + 1 = 10. Then add the 7 that are left."],
  ["Which is LESS — 11 or 20?",["20","11","Same","Both"],1,"Comparing expert!","Look at the tens: 1 ten or 2 tens. Which is less?"],
  ["What is 7 + 7?",["12","13","14","15"],2,"Doubles star!","Make 10 first: 7 + 3 = 10. Then add the 4 that are left."],
  ["What is 3 + 3?",["4","5","6","7"],2,"Adding genius!","Count up 3 more from 3!"],
  ["What is 8 + 7?",["13","14","15","16"],2,"Adding genius!","Make 10 first: 8 + 2 = 10. Then add the 5 that are left."],
  ["What is 13 + 5?",["16","17","18","19"],2,"Number superstar!","Keep the ten. Add just the ones: 3 + 5."],
  ["What is 4 + 5?",["7","8","9","10"],2,"Adding star!","Start at 5 and count up 4."],
  ["What is 5 + 6?",["9","10","11","12"],2,"Adding champ!","Make 10 first: 6 + 4 = 10. Then add the 1 that is left."],
  ["What is 5 + 7?",["10","11","12","13"],2,"Adding ace!","Make 10 first: 7 + 3 = 10. Then add the 2 that are left."],
  ["What is 8 + 5?",["11","12","13","14"],2,"Adding genius!","Make 10 first: 8 + 2 = 10. Then add the 3 that are left."],
  ["What is 9 + 5?",["12","13","14","15"],2,"Adding wizard!","Make 10 first: 9 + 1 = 10. Then add the 4 that are left."],
  ["What is 7 + 9?",["14","15","16","17"],2,"Big adder!","Make 10 first: 9 + 1 = 10. Then add the 6 that are left."],
  ["What is 6 + 6?",["10","11","12","13"],2,"Doubles star!","Make 10 first: 6 + 4 = 10. Then add the 2 that are left."],
  ["What is 4 + 8?",["10","11","12","13"],2,"Adding champ!","Make 10 first: 8 + 2 = 10. Then add the 2 that are left."],
  ["What is 9 + 3?",["10","11","12","13"],2,"Adding ace!","Make 10 first: 9 + 1 = 10. Then add the 2 that are left."],
  ["What is 2 + 9?",["9","10","11","12"],2,"Adding star!","Make 10 first: 9 + 1 = 10. Then add the 1 that is left."],
  ["What is 12 - 5?",["6","7","8","9"],1,"Subtraction star!","Take 2 to get down to 10. Then take 3 more."],
  ["What is 13 - 6?",["6","7","8","9"],1,"Subtraction ace!","Take 3 to get down to 10. Then take 3 more."],
  ["What is 14 - 8?",["4","5","6","7"],2,"Subtraction champ!","Take 4 to get down to 10. Then take 4 more."],
  ["What is 15 - 8?",["5","6","7","8"],2,"Careful subtract!","Take 5 to get down to 10. Then take 3 more."],
  ["What is 17 - 9?",["6","7","8","9"],2,"Subtraction wizard!","Take 7 to get down to 10. Then take 2 more."],
  ["What is 18 - 4?",["12","13","14","15"],2,"Tens subtract!","Keep the ten. Take 4 from the 8 ones."],
  ["What is 16 - 9?",["6","7","8","9"],1,"Subtraction star!","Take 6 to get down to 10. Then take 3 more."],
  ["How many tens are in the number 40?",["2","3","4","5"],2,"Tens expert!","Count by 10s until you reach 40. How many jumps did you make?"],
  ["How many tens are in the number 50?",["3","4","5","6"],2,"Place value star!","Count by 10s until you reach 50. How many jumps did you make?"],
  ["How many ones are in the number 16?",["4","5","6","7"],2,"Place value ace!","16 is 1 ten and some ones. Cover the 1 and look at what is left."],
  ["How many ones are in the number 18?",["6","7","8","9"],2,"Place value champ!","18 is 1 ten and some ones. Cover the 1 and look at what is left."],
  ["Count by 2s: 6, 8, 10, ___",["11","12","13","14"],1,"Skip counting star!","Add 2 to the last number. Count up 2 on your fingers."],
  ["Count by 5s: 15, 20, 25, ___",["28","29","30","35"],2,"Skip counter!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["Which is MORE — 14 or 11?",["11","14","Same","Both"],1,"Comparing star!","Both have 1 ten. Look at the ones: 4 or 1. Which is more?"],
  ["Which is LESS — 15 or 19?",["19","15","Same","Both"],1,"Comparing expert!","Both have 1 ten. Look at the ones: 5 or 9. Which is less?"],
  ["{P} has 6 berries and finds 6 more. How many total?",["10","11","12","13"],2,"Berry counter!","Make 10 first: 6 + 4 = 10. Then add the 2 that are left."],
  ["{P} had 14 apples and ate 5. How many left?",["7","8","9","10"],2,"Apple counter!","Take 4 to get down to 10. Then take 1 more."],
  ["{P} scored 7 points, then 5 more. How many points?",["10","11","12","13"],2,"Score adder!","Make 10 first: 7 + 3 = 10. Then add the 2 that are left."],
],
3:[
  ["{P} ran 14 laps. Then ran 3 more. How many laps total?",["15","16","17","18"],2,"Amazing!","Keep the ten. Add just the ones: 4 + 3."],
  ["Count by 2s: 2, 4, 6, ___",["7","8","9","10"],1,"Pattern master!","What comes after 6 counting by 2s?"],
  ["{P} has 14 berries and gives away 3. How many left?",["9","10","11","12"],2,"Subtraction star!","Keep the ten. Take away just the ones: 4 - 3."],
  ["Count by 5s: 5, 10, 15, ___",["18","19","20","21"],2,"Skip counting pro!","What comes after 15 counting by 5s?"],
  ["{P} scored 9 + 9 points. How many total?",["16","17","18","19"],2,"Double digits!","Make 10 first: 9 + 1 = 10. Then add the 8 that are left."],
  ["There are 27 berries. {P} eats 4. How many left?",["21","22","23","24"],2,"Great subtraction!","Keep the 2 tens. Take away just the ones: 7 - 4."],
  ["Count by 2s: 10, 12, 14, ___",["15","16","17","18"],1,"Pattern wizard!","Add 2 to the last number. Count up 2 on your fingers."],
  ["{P} has 13 Poke Balls and gets 6 more. How many total?",["17","18","19","20"],2,"Champion math!","Keep the ten. Add just the ones: 3 + 6."],
  ["What is 25 + 10?",["33","34","35","36"],2,"Tens adder!","Adding 10 makes the tens digit go up by 1. The ones stay the same."],
  ["Which number is ODD?",["4","7","6","8"],1,"Odd/even wizard!","Odd numbers end in 1, 3, 5, 7 or 9!"],
  ["Which number is EVEN?",["3","8","5","9"],1,"Even expert!","Even numbers end in 0, 2, 4, 6 or 8!"],
  ["{P} ran 34 laps and then 12 more. How many total?",["44","45","46","47"],2,"Big runner!","Tens with tens (30 + 10), ones with ones (4 + 2)."],
  ["What is 50 - 20?",["20","25","30","35"],2,"Tens subtract!","5 tens take away 2 tens. How many tens are left?"],
  ["Count by 10s: 10, 20, 30, ___",["35","38","40","45"],2,"Tens counter!","Adding 10 makes the tens digit go up by 1. The ones stay the same."],
  ["A triangle has how many corners?",["2","3","4","5"],1,"Shape detective!","Count the pointy corners on a triangle!"],
  ["What is 23 + 14?",["35","36","37","38"],2,"Careful adder!","Tens with tens (20 + 10), ones with ones (3 + 4)."],
  ["Which number is EVEN?",["11","12","15","17"],1,"Even star!","Even numbers split into two equal groups!"],
  ["{P} had 45 berries and gave away 15. How many left?",["25","28","30","35"],2,"Big subtract!","Take tens from tens (40 - 10), then ones from ones (5 - 5)."],
  ["What is 63 + 20?",["81","82","83","84"],2,"Tens expert!","Adding 20 makes the tens digit go up by 2. The ones stay the same."],
  ["Count by 5s: 25, 30, 35, ___",["38","39","40","41"],2,"Skip champ!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["A rectangle has how many sides?",["2","3","4","5"],2,"Shape star!","Count all the sides of a rectangle!"],
  ["Which number is ODD?",["10","15","12","18"],1,"Odd detective!","Odd numbers can't be split into equal pairs!"],
  ["What is 38 - 15?",["21","22","23","24"],2,"Careful subtract!","Take tens from tens (30 - 10), then ones from ones (8 - 5)."],
  ["{P} scored 42 + 17 points. How many total?",["57","58","59","60"],2,"Score genius!","Tens with tens (40 + 10), ones with ones (2 + 7)."],
  ["Count by 10s: 30, 40, 50, ___",["55","58","60","65"],2,"Tens master!","Adding 10 makes the tens digit go up by 1. The ones stay the same."],
  ["Which number is EVEN?",["21","20","25","23"],1,"Even champ!","Look at the last digit — is it 0, 2, 4, 6 or 8?"],
  ["What is 53 + 24?",["75","76","77","78"],2,"Adding star!","Tens with tens (50 + 20), ones with ones (3 + 4)."],
  ["A pentagon has how many sides?",["4","5","6","7"],1,"Shape explorer!","Draw a pentagon in the air and count the sides as you go."],
  ["{P} collected 70 stickers then gave away 30. How many left?",["30","35","40","45"],2,"Sticker counter!","7 tens take away 3 tens. How many tens are left?"],
  ["Count by 5s: 40, 45, 50, ___",["53","54","55","56"],2,"Skip wizard!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["Which number is ODD?",["2","9","4","6"],1,"Odd star!","Odd numbers always leave one left over!"],
  ["What is 41 + 26?",["65","66","67","68"],2,"Big adder!","Tens with tens (40 + 20), ones with ones (1 + 6)."],
  ["A square has how many corners?",["2","3","4","5"],2,"Shape ace!","Count the corners on a square!"],
  ["{P} had 78 berries and ate 35. How many left?",["41","42","43","44"],2,"Berry subtract!","Take tens from tens (70 - 30), then ones from ones (8 - 5)."],
  ["Count by 10s: 50, 60, 70, ___",["75","78","80","85"],2,"Big counter!","Adding 10 makes the tens digit go up by 1. The ones stay the same."],
  ["Which number is EVEN?",["13","14","19","11"],1,"Even wizard!","Which one splits into two equal groups?"],
  ["What is 52 + 34?",["84","85","86","87"],2,"Century adder!","Tens with tens (50 + 30), ones with ones (2 + 4)."],
  ["A hexagon has how many sides?",["4","5","6","7"],2,"Shape genius!","A hexagon looks like a honeycomb cell. Count its sides."],
  ["{P} ran 22 + 35 steps. How many total?",["55","56","57","58"],2,"Step counter!","Tens with tens (20 + 30), ones with ones (2 + 5)."],
  ["Count by 5s: 55, 60, 65, ___",["68","69","70","71"],2,"Skip master!","Add 5 to the last number. Counting by 5s always ends in 0 or 5."],
  ["Which number is EVEN?",["5","6","3","7"],1,"Even ace!","Which one can split into two equal groups?"],
  ["What is 72 - 30?",["40","41","42","43"],2,"Tens subtract!","Take 3 tens away from 7 tens. The ones stay the same."],
  ["{P} had 91 Pokemon cards and gave 21 away. How many left?",["68","69","70","71"],2,"Card counter!","Take tens from tens (90 - 20), then ones from ones (1 - 1)."],
  ["Count by 10s: 60, 70, 80, ___",["85","88","90","95"],2,"Counting on!","Adding 10 makes the tens digit go up by 1. The ones stay the same."],
  ["Which number is ODD?",["8","3","2","6"],1,"Odd detective!","Odd numbers always have one left over!"],
  ["What is 61 + 26?",["85","86","87","88"],2,"Adding ace!","Tens with tens (60 + 20), ones with ones (1 + 6)."],
  ["{P} collected 53 + 15 berries. How many total?",["66","67","68","69"],2,"Berry genius!","Tens with tens (50 + 10), ones with ones (3 + 5)."],
  ["Which number is EVEN?",["101","100","105","107"],1,"Hundred champ!","Look at the last digit — a 0 means even!"],
],
4:[
  ["{P} finds 3 groups of 4 berries. How many berries?",["12","10","11","14"],0,"Multiplying master!","Count by 4s and stop after three jumps."],
  ["What is 2 x 5?",["7","10","8","12"],1,"Times-table star!","Two fives. Count by 5s, two jumps."],
  ["What is 3 x 3?",["6","10","9","12"],2,"Threes champ!","Three groups of three. Count by 3s, three jumps."],
  ["{P} has 4 bags with 5 berries in each. How many berries?",["15","18","24","20"],3,"Berry counter!","Count by 5s, one jump for each bag."],
  ["What is 6 x 2?",["12","8","10","14"],0,"Doubles pro!","Six twos is the same as doubling 6."],
  ["What is 5 x 5?",["10","25","20","30"],1,"Five star!","Count by 5s and take five jumps."],
  ["{P} lines up 2 rows of 7 Poke Balls. How many Poke Balls?",["9","12","14","16"],2,"Row counter!","Two rows the same size. Double one row."],
  ["What is 4 x 4?",["8","12","20","16"],3,"Square master!","Four fours. Count by 4s, four jumps."],
  ["What is 10 x 3?",["30","13","20","33"],0,"Tens times!","Count by 10s, three jumps."],
  ["{P} eats 3 berries a day. How many in 5 days?",["8","15","12","18"],1,"Day counter!","Count by 3s, one jump for each day."],
  ["{P} splits 12 berries into 2 equal piles. How many in each pile?",["4","5","6","8"],2,"Sharing star!","Deal them out one at a time into two piles."],
  ["What is 10 divided by 2?",["3","4","6","5"],3,"Divide champ!","Split 10 into two equal groups."],
  ["{P} puts 15 berries into 3 equal baskets. How many per basket?",["5","3","4","6"],0,"Basket master!","Count by 3s up to 15. How many jumps?"],
  ["What is 20 divided by 4?",["4","5","6","8"],1,"Division ace!","Count by 4s up to 20 and count your jumps."],
  ["8 Poke Balls go into 2 equal bags. How many in each bag?",["2","3","4","5"],2,"Fair share!","Deal them out one at a time into two bags."],
  ["What is 18 divided by 3?",["5","7","9","6"],3,"Divide genius!","Count by 3s up to 18 and count your jumps."],
  ["4 friends share 16 berries evenly. How many does each friend get?",["4","3","5","6"],0,"Equal shares!","Deal the berries out one at a time to the four friends."],
  ["A team of 6 shares 24 berries evenly. How many does each get?",["3","4","5","6"],1,"Team share!","Count by 6s up to 24 and count your jumps."],
  ["What is HALF of 20?",["5","8","10","12"],2,"Halves hero!","Split 20 into two equal parts."],
  ["What is HALF of 14?",["6","8","9","7"],3,"Halving pro!","Split 14 into two equal parts."],
  ["A pizza is cut into 4 equal slices. {P} eats 1. What fraction is gone?",["1/4","1/2","1/3","1/8"],0,"Fraction star!","The bottom number is how many slices there are in all."],
  ["A snack bar has 3 equal pieces. {P} eats 2. What fraction did {P} eat?",["1/3","2/3","3/2","2/2"],1,"Fraction ace!","Top number is how many were eaten, bottom is how many there were."],
  ["Which fraction is the BIGGEST?",["1/3","1/4","1/2","1/8"],2,"Fraction champ!","The bigger the bottom number, the more pieces the pie is cut into."],
  ["Which fraction is the SMALLEST?",["1/2","1/3","1/4","1/8"],3,"Fraction wizard!","More pieces means each piece is tinier."],
  ["What is 120 + 30?",["150","140","160","170"],0,"Hundreds adder!","Add the tens first, then keep the hundred."],
  ["What is 200 - 50?",["140","150","160","175"],1,"Big subtract!","Break one hundred into two fifties."],
  ["{P} ran 150 steps then 125 more. How many steps?",["265","270","275","280"],2,"Step master!","Add the hundreds, then the tens, then the ones."],
  ["What is 340 + 200?",["440","520","560","540"],3,"Hundreds star!","Only the hundreds digit changes."],
  ["What is 500 - 250?",["250","150","200","300"],0,"Careful subtract!","Count back two hundreds first, then take off the last fifty."],
  ["{P} had 425 berries and gave away 100. How many left?",["315","325","335","425"],1,"Berry banker!","Only the hundreds digit changes."],
  ["What is 260 + 140?",["380","390","400","410"],2,"Carry champ!","Add the tens: 60 and 40 make a whole new hundred."],
  ["What is 730 - 300?",["330","400","470","430"],3,"Hundreds subtract!","Take 3 hundreds off the hundreds digit."],
  ["In 456, which digit is in the TENS place?",["5","4","6","0"],0,"Place value pro!","Ones sit at the end. Tens are next door to the ones."],
  ["In 382, which digit is in the HUNDREDS place?",["8","3","2","0"],1,"Hundreds hero!","Hundreds sit at the front of a three-digit number."],
  ["How many TENS are in 70?",["5","6","7","8"],2,"Tens counter!","Count by 10s up to 70 and count your jumps."],
  ["What number is 10 MORE than 195?",["196","200","215","205"],3,"Ten more!","Add one to the tens and watch what it does to the hundreds."],
  ["What number is 100 LESS than 640?",["540","440","630","560"],0,"Hundred less!","Change only the hundreds digit."],
  ["Count by 3s: 3, 6, 9, ___",["10","12","11","15"],1,"Threes wizard!","Keep adding 3."],
  ["Count by 4s: 4, 8, 12, ___",["14","15","16","20"],2,"Fours star!","Keep adding 4."],
  ["Count by 3s: 12, 15, 18, ___",["19","20","24","21"],3,"Threes master!","Keep adding 3."],
  ["Count by 25s: 25, 50, 75, ___",["100","80","90","125"],0,"Quarter counter!","Four jumps of 25 make one whole hundred."],
  ["The clock says 3:30. What time is it in 1 hour?",["4:00","4:30","3:45","5:30"],1,"Time keeper!","The minutes stay the same when you add a whole hour."],
  ["How many minutes are in HALF an hour?",["15","20","30","45"],2,"Clock master!","A whole hour is 60 minutes. Split it in two."],
  ["{P} naps from 2:00 to 4:00. How long is the nap?",["1 hour","3 hours","5 hours","2 hours"],3,"Nap timer!","Count the hours from the start time up to the end time."],
  ["How many minutes are in a QUARTER of an hour?",["15","10","20","25"],0,"Quarter hour!","An hour is 60 minutes cut into four equal parts."],
  ["How many nickels make 20 cents?",["3","4","5","6"],1,"Coin counter!","A nickel is 5 cents. Count by 5s up to 20."],
  ["{P} has 2 dimes and 1 nickel. How many cents?",["15","20","25","30"],2,"Money master!","A dime is 10 cents and a nickel is 5 cents."],
  ["How many quarters make one dollar?",["2","3","5","4"],3,"Dollar champ!","A quarter is 25 cents and a dollar is 100 cents."],
  ["{P} buys a berry for 30 cents and pays 50. What is the change?",["20","10","15","25"],0,"Change star!","Take the price away from what was handed over."],
  ["{P} has 3 boxes with 5 berries each, then eats 2. How many left?",["10","13","12","15"],1,"Two-step champ!","Find the total in the boxes first, then take away."],
  ["{P} catches 4 Pokemon a day for 3 days, then 2 more. How many total?",["12","13","14","16"],2,"Multi-step star!","Work out the three days first, then add the extras."],
  ["{P} had 20 berries, ate 5, then found 8. How many now?",["21","22","25","23"],3,"Berry tracker!","Do the eating first, then do the finding."],
  ["{P} walks 2 miles a day for 4 days. How many miles?",["8","6","7","10"],0,"Distance ace!","Count by 2s, one jump for each day."],
  ["What is 3 x 4?",["7","12","10","14"],1,"Times champ!","Three fours. Count by 4s, three jumps."],
  ["What is 2 x 8?",["10","14","16","18"],2,"Doubles star!","Two eights is the same as doubling 8."],
  ["{P} has 5 boxes with 2 berries in each. How many berries?",["7","8","12","10"],3,"Box counter!","Count by 2s, one jump for each box."],
  ["What is 10 x 5?",["50","15","40","55"],0,"Tens champ!","Count by 10s, five jumps."],
  ["{P} sees 3 nests with 3 eggs in each. How many eggs?",["6","9","8","12"],1,"Nest counter!","Count by 3s, one jump for each nest."],
  ["What is 4 x 5?",["9","16","20","25"],2,"Fives pro!","Count by 5s and take four jumps."],
  ["What is 12 divided by 3?",["3","5","6","4"],3,"Sharing ace!","Count by 3s up to 12 and count your jumps."],
  ["{P} shares 10 berries with 1 friend. Both get the same. How many each?",["5","4","6","2"],0,"Fair sharer!","There are two of them. Deal the berries out one at a time into two piles."],
  ["What is HALF of 16?",["6","8","7","10"],1,"Halving star!","Split 16 into two equal parts."],
  ["What is 30 divided by 10?",["2","10","3","5"],2,"Tens divider!","Count by 10s up to 30 and count your jumps."],
  ["A cake has 4 equal slices. {P} eats 3. What fraction did {P} eat?",["1/4","3/3","4/3","3/4"],3,"Cake fraction!","Top number is how many were eaten, bottom is how many there were."],
  ["A sandwich is cut into 2 equal pieces. What fraction is one piece?",["1/2","1/3","2/1","1/4"],0,"Half hero!","The bottom number is how many pieces there are in all."],
  ["Which fraction is BIGGER: 1/2 or 1/6?",["1/6","1/2","They are the same","Neither"],1,"Fraction pro!","Cut one pie into 2 pieces and another into 6. Which way gives the bigger slice?"],
  ["What is 150 + 50?",["190","250","200","210"],2,"Hundreds whiz!","Two fifties make a whole hundred."],
  ["What is 400 - 100?",["200","350","500","300"],3,"Subtract star!","Only the hundreds digit changes."],
  ["{P} collected 230 stickers, then 110 more. How many stickers?",["340","330","320","350"],0,"Sticker adder!","Add the hundreds, then the tens, then the ones."],
  ["What is 650 - 200?",["350","450","550","400"],1,"Hundreds champ!","Take 2 hundreds off the hundreds digit."],
  ["In 719, which digit is in the ONES place?",["7","1","9","0"],2,"Ones finder!","The ones sit at the very end of the number."],
  ["In 264, which digit is in the TENS place?",["2","4","8","6"],3,"Tens spotter!","Ones sit at the end. Tens are next door to the ones."],
  ["What number is 10 LESS than 305?",["295","300","205","315"],0,"Ten less!","There are no tens to take, so break open one of the hundreds."],
  ["Count by 4s: 12, 16, 20, ___",["22","24","25","28"],1,"Fours champ!","Keep adding 4."],
  ["Count by 25s: 100, 125, 150, ___",["160","200","175","250"],2,"Quarter champ!","Keep adding 25."],
  ["The clock says 7:00. What time is it in half an hour?",["7:15","8:00","8:30","7:30"],3,"Half-hour hero!","Half an hour is 30 minutes. The minutes move and the hour stays."],
  ["How many dimes make one dollar?",["10","5","20","100"],0,"Dime counter!","A dollar is 100 cents. Count by tens until you reach it."],
  ["{P} has 1 quarter and 2 dimes. How many cents?",["35","45","40","50"],1,"Coin champ!","A quarter is 25 cents and a dime is 10 cents."],
  ["{P} has 4 bags of 3 berries and finds 5 more. How many berries?",["15","12","17","20"],2,"Two-step pro!","Find the berries in the bags first, then add the extras."],
  ["{P} had 30 berries and gave 5 to each of 4 friends. How many left?",["20","15","5","10"],3,"Sharing tracker!","Work out how many were given away first, then take that away."],
],
},
reading:{
1:[
  ["What letter does CAT start with?",["B","C","D","F"],1,"Letter star!","Cuh... what letter makes that sound?"],
  ["Which word rhymes with HAT?",["Run","Bat","Dog","Fish"],1,"Rhyme champ!","Listen to the ending sound of HAT. Which word ends the same way?"],
  ["What sound does the letter B make?",["Muh","Tuh","Buh","Puh"],2,"Sound genius!","Think of BALL and BEAR. What sound do they both start with?"],
  ["Which word rhymes with BIG?",["Cat","Dog","Pig","Fish"],2,"Rhyme wizard!","Say each word out loud. Which one ends like BIG?"],
  ["What letter does APPLE start with?",["E","B","A","O"],2,"Alphabet ace!","Say apple slowly: aaa-pple. Which letter makes that first sound?"],
  ["Which word rhymes with SIT?",["Run","Jump","Hit","Walk"],2,"Rhyme master!","Rhyming words end the same. Try saying each one right after SIT."],
  ["What animal says WOOF?",["Cat","Dog","Cow","Bird"],1,"Animal sounds ace!","Which pet wags its tail and barks?"],
  ["Which word rhymes with MAP?",["Cup","Nap","Dog","Fish"],1,"Rhyme star!","Listen to the ending sound of MAP. Which word ends the same way?"],
  ["What animal says MOO?",["Dog","Cat","Cow","Duck"],2,"Farm animal expert!","Which farm animal gives us milk?"],
  ["Which word rhymes with PIG?",["Cat","Dig","Dog","Fish"],1,"Rhyme champ!","Say each word out loud. Which one ends like PIG?"],
  ["What sound does the letter M make?",["Buh","Muh","Nuh","Puh"],1,"Sound star!","Think of MOM and MOON. What sound do they both start with?"],
  ["What letter does FISH start with?",["D","E","F","G"],2,"Letter genius!","Fff... what letter makes that sound?"],
  ["Which word rhymes with FUN?",["Run","Dog","Cat","Bird"],0,"Rhyme wizard!","Say each word out loud. Which one ends like FUN?"],
  ["What sound does the letter T make?",["Duh","Muh","Tuh","Puh"],2,"Sound genius!","Think of TOP and TAIL. What sound do they both start with?"],
  ["What letter does BALL start with?",["A","B","C","D"],1,"Alphabet star!","Buh... what letter makes that sound?"],
  ["Which word rhymes with RED?",["Blue","Bed","Green","Black"],1,"Rhyme ace!","Say each word out loud. Which one ends like RED?"],
  ["What animal says QUACK?",["Dog","Cat","Duck","Cow"],2,"Animal sounds!","Which bird swims in ponds and has a flat beak?"],
  ["Which word rhymes with HOP?",["Run","Jump","Stop","Walk"],2,"Rhyme star!","Rhyming words end the same. Try saying each one right after HOP."],
  ["What sound does the letter S make?",["Buh","Sss","Tuh","Muh"],1,"Sound champ!","Think of SNAKE and SUN. What sound do they both start with?"],
  ["Which word is THE?",["A","An","The","It"],2,"Sight word star!","THE is the most common word in English!"],
  ["Which word rhymes with CAKE?",["Bake","Cow","Dog","Fish"],0,"Rhyme champ!","Rhyming words end the same. Try saying each one right after CAKE."],
  ["Which word is AND?",["An","Or","And","But"],2,"Sight word champ!","AND connects things — cats AND dogs!"],
  ["What letter does PIG start with?",["N","O","P","Q"],2,"Letter star!","Puh... what letter makes that sound?"],
  ["Which word is MY?",["Me","My","By","I"],1,"Sight word ace!","MY shows something belongs to you — MY book!"],
  ["What sound does the letter R make?",["Buh","Muh","Rrr","Tuh"],2,"Sound star!","Think of RAIN and RUN. What sound do they both start with?"],
  ["What letter does KING start with?",["I","J","K","L"],2,"Alphabet ace!","Kuh... what letter makes that sound?"],
  ["Which word rhymes with BOAT?",["Cat","Coat","Dog","Bird"],1,"Rhyme master!","Rhyming words end the same. Try saying each one right after BOAT."],
  ["Which word rhymes with NIGHT?",["Day","Light","Morning","Noon"],1,"Rhyme wizard!","Say each word out loud. Which one ends like NIGHT?"],
  ["What sound does the letter N make?",["Muh","Nuh","Buh","Tuh"],1,"Sound ace!","Say nose slowly. What sound do you hear first?"],
  ["What letter does HOUSE start with?",["F","G","H","I"],2,"Letter champ!","Huh... what letter makes that sound?"],
  ["Which word rhymes with FROG?",["Cat","Sun","Bird","Log"],3,"Rhyme star!","Say each word out loud. Which one ends like FROG?"],
  ["What animal says OINK?",["Dog","Cat","Pig","Cow"],2,"Animal sounds!","Which pink farm animal loves rolling in mud?"],
  ["Which word rhymes with TREE?",["Bush","Bee","Root","Branch"],1,"Rhyme champ!","Rhyming words end the same. Try saying each one right after TREE."],
  ["What sound does the letter L make?",["Buh","Muh","Lll","Tuh"],2,"Sound detective!","Think of LION and LEAF. What sound do they both start with?"],
  ["What letter does WATER start with?",["T","U","V","W"],3,"Letter ace!","Wuh... what letter makes that sound?"],
  ["Which word starts with WH — like WHEEL?",["Train","Whale","Frog","Cat"],1,"WH spotter!","WH makes the sound at the start of WHEN and WHAT. Which word starts that way?"],
  ["What letter does OWL start with?",["M","N","O","P"],2,"Letter ace!","Ohh... what letter makes that sound?"],
  ["{P} found a big red ball. What did {P} find?",["A blue hat","A big red ball","A small toy","A yellow star"],1,"Story star!","What did the sentence say {P} found?"],
  ["Which word rhymes with RAIN?",["Snow","Train","Cloud","Wind"],1,"Rhyme master!","Rhyming words end the same. Try saying each one right after RAIN."],
  ["What sound does the letter D make?",["Buh","Duh","Muh","Tuh"],1,"Sound star!","Think of DOG and DUCK. What sound do they both start with?"],
  ["What letter does EGG start with?",["C","D","E","F"],2,"Letter star!","Eh... what letter makes that sound?"],
  ["Which word rhymes with KING?",["Queen","Ring","Crown","Prince"],1,"Rhyme ace!","Rhyming words end the same. Try saying each one right after KING."],
  ["Which word rhymes with PAN?",["Dog","Bird","Ran","Fish"],2,"Rhyme champ!","Say each word out loud. Which one ends like PAN?"],
  ["{P} hid under the bed. Where did {P} hide?",["On the roof","Under the bed","In a tree","Behind a rock"],1,"Where reader!","What place did the sentence mention?"],
  ["What do you call the person who WRITES a book?",["Illustrator","Author","Publisher","Reader"],1,"Book expert!","This person thinks up the story and writes all the words down."],
  ["What does the ILLUSTRATOR of a book do?",["Writes the words","Draws the pictures","Prints the book","Sells the book"],1,"Book artist!","The illustrator creates all the pictures!"],
  ["Which sentence is capitalized correctly?",["the bird flew.","The bird flew.","THE bird flew.","tHe bird flew."],1,"Capital starter!","The first letter is a capital. The rest of that word stays small."],
  ["Which sentence uses capitals correctly?",["Today i played outside.","Today I played outside.","today I played outside.","today i played outside."],1,"Capital I!","A sentence starts with a capital letter, and the word I is a capital letter too."],
  ["Which mark ends a TELLING sentence — like 'The cat sat'?",["?","!",".",","],2,"Period pro!","A period ends a sentence that tells something!"],
  ["Which mark ends a QUESTION?",[".",",","?","!"],2,"Question mark star!","A question mark ends a sentence that asks something!"],
  ["Which mark shows EXCITEMENT — like 'I won'?",[".",",","?","!"],3,"Excited ending!","An exclamation mark shows excitement or surprise!"],
  ["Change the S in SAT to M — what new word do you get?",["MAT","MET","MOP","MUG"],0,"Sound swapper!","Take away S, put in M — what new word starts with M-A?"],
  ["Which word does NOT belong — circle, square, triangle, or apple?",["Circle","Square","Triangle","Apple"],3,"Sorting star!","Three of these are shapes — which one is NOT a shape?"],
  ["Which word rhymes with CAT?",["Dog","Hat","Bird","Fish"],1,"Rhyme champ!","Rhyming words end the same. Try saying each one right after CAT."],
  ["Which word rhymes with SUN?",["Moon","Star","Run","Sky"],2,"Rhyme master!","Say each word out loud. Which one ends like SUN?"],
  ["Which word rhymes with DOG?",["Cat","Frog","Bird","Fish"],1,"Rhyme wizard!","Listen to the ending sound of DOG. Which word ends the same way?"],
],
2:[
  ["{P} sat on a ___. Which word fits?",["Purple","Log","Loudly","Never"],1,"Reading genius!","Which word makes the sentence make sense?"],
  ["What word fits? {P} can go very ___.",["Under","Fast","Purple","Never"],1,"Smart reader!","Try each word in the sentence. Which one tells how {P} can move?"],
  ["Which word rhymes with FIRE?",["Water","Jump","Tire","Rain"],2,"Rhyme rockstar!","Rhyming words end the same. Try saying each one right after FIRE."],
  ["What sound does a cat make?",["Woof","Moo","Meow","Quack"],2,"Animal expert!","Think about the sound a cat makes when it wants your attention."],
  ["What word fits? {P} can ___ very fast.",["Purple","Run","Never","Under"],1,"Reading star!","Which word shows what {P} can do?"],
  ["Which word rhymes with BEACH?",["Sand","Reach","Wave","Shell"],1,"Rhyme hero!","Rhyming words end the same. Try saying each one right after BEACH."],
  ["Which word starts with the same sound as SHIP?",["Train","Shell","Frog","Ball"],1,"Sound detective!","Sh... sh... which word starts the same?"],
  ["Which word has a SHORT vowel sound?",["Pie","Cat","Bee","Toe"],1,"Short vowel star!","A short vowel is a quick sound, like the A in 'hat' or the U in 'bug'. The other words say a letter's name."],
  ["Which word starts with SH — like a SHark?",["Train","Frog","Shine","Ball"],2,"SH spotter!","Sh... sh... which word starts the same as shark?"],
  ["Which word rhymes with SLEEP?",["Wake","Dream","Deep","Rest"],2,"Rhyme champ!","Say each word out loud. Which one ends like SLEEP?"],
  ["Which word has a LONG vowel sound?",["Fish","Desk","Kite","Milk"],2,"Long vowel ace!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["{P} jumped into the lake. Where did {P} jump?",["Into a tree","Into the lake","Over a hill","Under a rock"],1,"Story star!","What did the sentence say {P} jumped into?"],
  ["Which word starts with CH — like a CHerry?",["Train","Shell","Chip","Ball"],2,"CH starter!","Ch... ch... which word starts the same as cherry?"],
  ["Which word rhymes with JUMP?",["Fall","Run","Dump","Slide"],2,"Rhyme wizard!","Listen to the ending sound of JUMP. Which word ends the same way?"],
  ["Which word has a SHORT vowel sound?",["Day","Sea","Sit","Oak"],2,"Short vowel champ!","Short vowels are quick little sounds. Long vowels say the letter's name. Say each word out loud."],
  ["{P} ate the apple quickly. What did {P} eat?",["A berry","A cookie","An apple","A sandwich"],2,"Story reader!","What did the sentence say {P} ate?"],
  ["Which word starts with TH — like a THorn?",["Frog","Train","Thin","Ball"],2,"TH starter!","Th... th... which word begins with TH?"],
  ["Which word rhymes with MOON?",["Sun","Spoon","Star","Cloud"],1,"Rhyme ace!","Rhyming words end the same. Try saying each one right after MOON."],
  ["Which word has a LONG vowel sound?",["Hand","Lamp","Cake","Sock"],2,"Long vowel star!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["{P} ran to the park to play. Where did {P} go?",["To school","To the store","To the park","To the beach"],2,"Where reader!","What place did the sentence mention?"],
  ["Which word starts with SH?",["Cheese","Shoe","Train","Frog"],1,"SH detector!","Make a quiet shhh sound. Which word starts that way?"],
  ["Which word rhymes with BRAVE?",["Scare","Cave","Bold","Strong"],1,"Rhyme master!","Say each word out loud. Which one ends like BRAVE?"],
  ["Which word has a SHORT vowel sound?",["Tie","Hay","Cup","Eel"],2,"Short vowel ace!","Short vowels are quick little sounds. Long vowels say the letter's name. Say each word out loud."],
  ["{P} was happy because it won the race. How did {P} feel?",["Sad","Angry","Happy","Scared"],2,"Feelings reader!","What word describes how {P} felt?"],
  ["Which word starts with CH?",["Train","Frog","Cherry","Ball"],2,"CH detector!","Make the ch sound — ch, ch, ch. Which word starts that way?"],
  ["Which word rhymes with STAR?",["Moon","Car","Sun","Cloud"],1,"Rhyme star!","Listen to the ending sound of STAR. Which word ends the same way?"],
  ["Which word has a LONG vowel sound?",["Duck","Nest","Bone","Ring"],2,"Long vowel champ!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["{P} was cold so it put on a coat. Why did {P} put on a coat?",["It was raining","It was cold","It was dark","It was wet"],1,"Why reader!","What reason did the sentence give?"],
  ["Which word starts with TH?",["Frog","Train","Three","Ball"],2,"TH ace!","Put your tongue between your teeth and say th. Which word starts that way?"],
  ["Which word has a SHORT vowel sound?",["Ice","Key","Hen","Toe"],2,"Short vowel star!","A short vowel is a quick sound, like the A in 'hat' or the U in 'bug'. The other words say a letter's name."],
  ["{P} and its best friend played all day. Who did {P} play with?",["A teacher","Its best friend","A stranger","Its mom"],1,"Who reader!","Who did the sentence say {P} played with?"],
  ["Which word starts with SH?",["Frog","Train","Ball","Shark"],3,"SH champ!","Make a quiet shhh sound. Which word starts that way?"],
  ["Which word rhymes with RING?",["Crown","Sing","Hat","Boot"],1,"Rhyme wizard!","Rhyming words end the same. Try saying each one right after RING."],
  ["Which word has a LONG vowel sound?",["Jump","Sand","Kite","Bell"],2,"Long vowel ace!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["{P} found a big blue egg near the lake. What color was the egg?",["Red","Green","Blue","Yellow"],2,"Detail reader!","What color did the sentence say the egg was?"],
  ["Which word starts with CH?",["Frog","Chin","Train","Star"],1,"CH star!","Make the ch sound — ch, ch, ch. Which word starts that way?"],
  ["Which word rhymes with PLAY?",["Night","Day","Moon","Sun"],1,"Rhyme champ!","Say each word out loud. Which one ends like PLAY?"],
  ["Which word has a SHORT vowel sound?",["Ape","Tea","Bow","Fog"],3,"Short vowel master!","A short vowel is a quick sound, like the A in 'hat' or the U in 'bug'. The other words say a letter's name."],
  ["{P} looked up and saw the stars were bright. What did {P} see?",["The sun","The moon","The stars","The clouds"],2,"What reader!","What did the sentence say {P} saw?"],
  ["Which word starts with TH?",["Frog","Ball","Thumb","Train"],2,"TH detective!","Put your tongue between your teeth and say th. Which word starts that way?"],
  ["Which word rhymes with HILL?",["Valley","Fill","Mountain","Rock"],1,"Rhyme genius!","Listen to the ending sound of HILL. Which word ends the same way?"],
  ["Which word has a LONG vowel sound?",["Frog","Drum","Tune","Sled"],2,"Long vowel star!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["{P} woke up early and ate breakfast. When did {P} eat?",["At night","In the evening","Early in the morning","At lunchtime"],2,"When reader!","When did the sentence say {P} ate?"],
  ["Which word starts with SH?",["Train","Frog","Sheep","Ball"],2,"SH spotter!","Make a quiet shhh sound. Which word starts that way?"],
  ["Which word rhymes with BLOCK?",["Brick","Clock","Stone","Wall"],1,"Rhyme wizard!","Say BLOCK, then say each word. Which ending sounds the same?"],
  ["Which word has a SHORT vowel sound?",["Age","Tea","Log","Sky"],2,"Short vowel champ!","A short vowel is a quick sound, like the A in 'hat' or the U in 'bug'. The other words say a letter's name."],
  ["Which word starts with SH — like SHEEP?",["Train","Shoe","Ball","Frog"],1,"SH spotter!","SH makes one special sound — SHHH!"],
  ["Which word starts with CH — like CHEESE?",["Train","Fish","Chip","Ball"],2,"CH starter!","CH makes one sound — like CHHHH!"],
  ["Which word starts with TH — like THREE?",["Frog","Three","Ball","Cat"],1,"TH finder!","TH is two letters that make one special sound!"],
  ["Clap out the word CAT — how many syllables does it have?",["1","2","3","4"],0,"Syllable star!","CAT is one quick clap — just one part!"],
  ["Clap out the word HAPPY — how many syllables does it have?",["1","2","3","4"],1,"Syllable champ!","HAP-PY — clap twice — two parts!"],
  ["Clap out ELEPHANT — how many syllables does it have?",["1","2","3","4"],2,"Syllable genius!","EL-E-PHANT — how many claps?"],
  ["Which word starts with BL — like the color BLue?",["Spot","Clap","Bloom","Train"],2,"BL starter!","BL... BL... which word begins with BL?"],
  ["Which word starts with TR — like a TRuck?",["Frog","Bloom","Clap","Train"],3,"TR starter!","TR... TR... which word begins with TR?"],
  ["Which word starts with ST — like a STop sign?",["Frog","Star","Bloom","Train"],1,"ST starter!","ST... ST... which word begins with ST?"],
  ["Which word starts with CL — like a CLoud?",["Frog","Train","Clap","Star"],2,"CL starter!","CL... CL... which word begins with CL?"],
  ["Which word rhymes with CHAIR?",["Table","Bear","Desk","Lamp"],1,"Rhyme master!","Rhyming words end the same. Try saying each one right after CHAIR."],
],
3:[
  ["{P} ran ___ the tall mountain.",["up","purple","loudly","never"],0,"Sentence superstar!","Which word tells where {P} ran?"],
  ["{P} was ___ because it won the race.",["under","happy","purple","loudly"],1,"Great reading!","Which word shows how {P} felt?"],
  ["The sky is ___ on a sunny day.",["purple","sing","blue","run"],2,"Sentence genius!","Look up on a sunny day. What color do you see?"],
  ["{P} jumped ___ the big puddle.",["over","purple","loudly","never"],0,"Reading rockstar!","Which word tells how {P} jumped?"],
  ["Which sentence makes sense?",["The cat barked loudly.","The dog barked loudly.","The fish barked loudly.","The bird barked loudly."],1,"Logic master!","Which animal makes a barking sound?"],
  ["{P} felt ___ when it evolved!",["never","under","excited","purple"],2,"Feeling words!","How would you feel if you got bigger and stronger? Pick the feeling word."],
  ["The word UN-happy means ___.",["Very happy","Not happy","A little happy","Super happy"],1,"Prefix pro!","UN means 'not' — so unhappy means...?"],
  ["Which word has TWO syllables?",["Truck","Grass","Happy","Skunk"],2,"Syllable star!","Clap it out: Hap-py — how many claps?"],
  ["The suffix -FUL means 'full of.' HELP-FUL means ___.",["Without help","Full of help","Needs help","Gives help"],1,"Suffix ace!","-ful means full of — helpful means full of...?"],
  ["{P} was care-less with its toys. CARELESS means ___.",["Full of care","Very careful","Without care","Extra careful"],2,"Suffix detective!","-less means 'without' — careless means without...?"],
  ["The word RE-do means ___.",["Not do","Do before","Do again","Do slowly"],2,"Prefix star!","RE means 'again' — redo means do...?"],
  ["Which word has TWO syllables?",["Stretch","Scratch","Rainbow","Through"],2,"Syllable champ!","Clap it out: Rain-bow — how many claps?"],
  ["A story where a slow turtle beats a speedy rabbit teaches ___.",["Run very fast","Keep going and never give up","Turtles are smarter","Rabbits should sleep more"],1,"Moral master!","The turtle was slow, but it never stopped. What did that help it do?"],
  ["Which word has a LONG vowel sound?",["Crab","Flag","Rain","Tent"],2,"Long vowel ace!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word UN-lock means ___.",["Lock again","Lock tightly","Open something locked","Make it stronger"],2,"Prefix genius!","UN means the opposite — unlock is the opposite of lock!"],
  ["Which word has TWO syllables?",["Bridge","Branch","Pencil","Spring"],2,"Syllable ace!","Clap it out: Pen-cil — how many claps?"],
  ["The suffix -LESS means 'without.' HOPE-LESS means ___.",["Full of hope","Very hopeful","Without hope","Gives hope"],2,"Suffix star!","-less means 'without' — hopeless means without...?"],
  ["{P} would not give up no matter what. This shows that {P} is ___.",["Lazy","Brave and determined","Afraid","Very tired"],1,"Character trait!","What word describes someone who never gives up?"],
  ["The word RE-build means ___.",["Not build","Build before","Build again","Build slowly"],2,"Prefix champ!","RE means again — rebuild means build...?"],
  ["Which word has TWO syllables?",["String","Splash","Basket","Stream"],2,"Syllable star!","Clap it out: Bas-ket — how many claps?"],
  ["{P} was joy-FUL after winning. JOYFUL means ___.",["Without joy","Full of joy","A little joy","Needs joy"],1,"Suffix ace!","-ful means 'full of' — joyful means full of...?"],
  ["A story ends: always tell the truth. What is the LESSON?",["Lie when you must","Be honest always","Never speak","Run fast"],1,"Moral star!","What does the story want you to learn?"],
  ["Which word has a LONG vowel sound?",["Grass","Truck","Dream","Skunk"],2,"Long vowel star!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word UN-safe means ___.",["Very safe","Somewhat safe","Not safe","Extra safe"],2,"Prefix detective!","UN means 'not' — unsafe means not...?"],
  ["Which word has TWO syllables?",["Cloud","Bread","Table","Chair"],2,"Syllable champ!","Clap it out: Ta-ble — how many claps?"],
  ["THANK-FUL means ___.",["Without thanks","Full of thanks","Needs thanks","Before thanks"],1,"Suffix genius!","-ful means full of — thankful means full of...?"],
  ["{P} learned from its mistake and tried again. This teaches ___.",["Give up when things are hard","Mistakes help us learn and grow","Never make mistakes","Ask for help always"],1,"Moral master!","{P} made a mistake, tried again, and got better. What did the mistake help it do?"],
  ["Which word has a LONG vowel sound?",["Gift","Bump","Boat","Doll"],2,"Long vowel ace!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word RE-play means ___.",["Not play","Play before","Play again","Play slowly"],2,"Prefix ace!","RE means 'again' — replay means play...?"],
  ["Which word has TWO syllables?",["Snake","Plant","Robot","Spoon"],2,"Syllable star!","Clap it out: Ro-bot — how many claps?"],
  ["FEAR-LESS means ___.",["Full of fear","Very fearful","Without fear","Extra fearful"],2,"Suffix star!","-less means 'without' — fearless means without...?"],
  ["{P} shares food with a hungry friend. This story teaches ___.",["Always keep food for yourself","Sharing makes everyone happy","Food is for eating fast","Never share your food"],1,"Moral ace!","What lesson does the story teach about sharing?"],
  ["Which word has a LONG vowel sound?",["Plum","Step","Cube","Hill"],2,"Long vowel champ!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word UN-kind means ___.",["Very kind","Not kind","Sort of kind","Extra kind"],1,"Prefix star!","UN means 'not' — unkind means not...?"],
  ["Which word has TWO syllables?",["Scream","Strong","Flower","Church"],2,"Syllable ace!","Clap it out: Flow-er — how many claps?"],
  ["WONDER-FUL means ___.",["Without wonder","Full of wonder","Needs wonder","Before wonder"],1,"Suffix champ!","-ful means full of — wonderful means full of...?"],
  ["In the word WONDERFUL, the suffix is ___.",["Wonder","Won","ful","derful"],2,"Suffix detective!","The suffix is the ending that changes the meaning!"],
  ["Which word has a LONG vowel sound?",["Basket","Rabbit","Street","Puppet"],2,"Long vowel star!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word RE-fill means ___.",["Not fill","Empty out","Fill again","Fill slowly"],2,"Prefix ace!","RE means 'again' — refill means fill...?"],
  ["Which word has TWO syllables?",["Flight","Shrimp","Butter","Squirt"],2,"Syllable star!","Clap it out: But-ter — how many claps?"],
  ["SLEEP-LESS means ___.",["Full of sleep","Very sleepy","Without sleep","Needs sleep"],2,"Suffix genius!","-less means 'without' — sleepless means without...?"],
  ["{P} helped others and felt happy. This story teaches ___.",["Keep everything for yourself","Helping others makes you happy too","Never help anyone","Always ask for rewards"],1,"Moral master!","What did {P} learn from helping?"],
  ["Which word has a LONG vowel sound?",["Fun","Dog","Sky","Cup"],2,"Long vowel ace!","A long vowel says its letter's name, like the O in 'go' or the E in 'me'. Say each word out loud."],
  ["The word UN-wrap means ___.",["Wrap again","Wrap tightly","Open by unwrapping","Hide it away"],2,"Prefix detective!","Unwrap means you open something that was wrapped."],
  ["Which word has TWO syllables?",["Spread","Sprint","Garden","Squeal"],2,"Syllable champ!","Clap it out: Gar-den — how many claps?"],
  ["PEACE-FUL means ___.",["Without peace","Full of peace","Needs peace","Sort of peaceful"],1,"Suffix star!","-ful means full of — peaceful means full of...?"],
],
4:[
  ["Which word is a NOUN?",["rabbit","jumped","sleepy","quickly"],0,"Noun know-how!","A noun names a person, a place, or a thing. Which one could you point at?"],
  ["In 'The old mountain stood silently,' which word is the NOUN?",["old","mountain","stood","silently"],1,"Noun detective!","A noun names a person, a place, or a thing. Which one is a place?"],
  ["Which word is a NOUN?",["shiny","softly","school","gave"],2,"Noun star!","A noun names a person, a place, or a thing. Which one is somewhere you could go?"],
  ["In 'A tiny bug crawled slowly,' which word is the NOUN?",["tiny","crawled","slowly","bug"],3,"Noun champ!","A noun names a person, a place, or a thing. Which word is the thing doing something?"],
  ["Which word is a NOUN?",["butterfly","wiggle","bright","carefully"],0,"Noun genius!","A noun names a person, a place, or a thing. Which one is something alive you could see?"],
  ["{P} found a shiny stone. Which word is a NOUN?",["found","stone","shiny","a"],1,"Noun ace!","A noun names a person, a place, or a thing. Which word is the thing {P} found?"],
  ["In 'A hungry fox hunted quietly,' which word is the NOUN?",["hungry","hunted","fox","quietly"],2,"Noun wizard!","A noun names a person, a place, or a thing. Which one is an animal?"],
  ["Which word is a VERB?",["ladder","purple","gentle","swim"],3,"Verb victory!","A verb is an action, something you can DO. Which one could you act out?"],
  ["Which word is an ACTION word?",["sparkle","cupboard","gentle","cheerful"],0,"Action ace!","A verb is an action, something you can DO. Which one is something happening?"],
  ["In 'The bird sang a happy song,' which word is the VERB?",["bird","sang","happy","song"],1,"Verb star!","A verb is an action, something you can DO. What did the bird DO?"],
  ["In 'Snowflakes drifted down quietly,' which word is the VERB?",["snowflakes","down","drifted","quietly"],2,"Verb champ!","A verb is an action, something you can DO. What were the snowflakes DOING?"],
  ["{P} climbed the enormous treehouse. Which word is the VERB?",["treehouse","enormous","the","climbed"],3,"Verb genius!","A verb is an action, something you can DO. What did {P} DO?"],
  ["In 'A pebble fell on the quiet street,' which word is the VERB?",["fell","pebble","quiet","street"],0,"Verb wizard!","A verb is an action, something you can DO. What did the pebble DO?"],
  ["Which word is an ADJECTIVE?",["kitten","fluffy","runs","fence"],1,"Describing star!","An adjective describes something. Which word tells you WHAT KIND?"],
  ["In 'The huge wave crashed loudly,' which word is the ADJECTIVE?",["wave","crashed","huge","loudly"],2,"Adjective ace!","An adjective describes something. Which word tells you what the wave was like?"],
  ["Which word is a DESCRIBING word?",["rake","dig","garden","muddy"],3,"Describing champ!","An adjective describes something. Which one could tell you about a boot?"],
  ["In 'A cold wind blew hard,' which word is the ADJECTIVE?",["cold","wind","blew","hard"],0,"Adjective star!","An adjective describes something. Which word tells you what the wind was like?"],
  ["{P} wore a spotty scarf. Which word is the ADJECTIVE?",["scarf","spotty","wore","a"],1,"Adjective genius!","An adjective describes something. Which word tells you what the scarf looked like?"],
  ["In 'The brave hero rode away,' which word is the ADJECTIVE?",["hero","rode","brave","away"],2,"Adjective wizard!","An adjective describes something. Which word tells you what the hero was like?"],
  ["Which mark ends this sentence? Where did {P} go ___",["A period .","An exclamation mark !","A comma ,","A question mark ?"],3,"Punctuation pro!","This sentence is asking something. Which mark do you use when you ask?"],
  ["Which mark ends this sentence? {P} ate a red berry ___",["A period .","A question mark ?","An exclamation mark !","A comma ,"],0,"Punctuation star!","This sentence just tells you something calmly. Which mark ends a telling sentence?"],
  ["Which mark ends this sentence? Watch out ___",["A period .","An exclamation mark !","A question mark ?","A comma ,"],1,"Punctuation champ!","Say it out loud. This one is shouted, so which mark shows a big feeling?"],
  ["Which mark ends this sentence? How many berries do you have ___",["A period .","An exclamation mark !","A question mark ?","A comma ,"],2,"Punctuation ace!","Somebody wants an answer. Which mark do you use when you ask?"],
  ["Which mark ends this sentence? The sun is warm today ___",["A question mark ?","An exclamation mark !","A comma ,","A period ."],3,"Punctuation genius!","Nothing is being asked and nobody is shouting. Which mark ends a plain telling sentence?"],
  ["Which mark ends this sentence? Wow, what a huge splash ___",["An exclamation mark !","A period .","A question mark ?","A comma ,"],0,"Punctuation wizard!","Say it out loud. It bursts out, so which mark shows a big feeling?"],
  ["Which mark ends this sentence? Is that a wild Pokemon ___",["A period .","A question mark ?","An exclamation mark !","A comma ,"],1,"Punctuation detective!","This sentence wants an answer back. Which mark do you use when you ask?"],
  ["Which mark ends this sentence? Hooray, we found it ___",["A period .","A question mark ?","An exclamation mark !","A comma ,"],2,"Punctuation hero!","Say it out loud. It is a cheer, so which mark shows excitement?"],
  ["Which mark ends this sentence? {P} took a long nap ___",["A question mark ?","An exclamation mark !","A comma ,","A period ."],3,"Punctuation whiz!","This one just tells you what happened. Which mark ends a telling sentence?"],
  ["{P} packed apples ___ berries and water. Which mark goes in the blank?",["A comma ,","A period .","A question mark ?","An exclamation mark !"],0,"List master!","Three things are being listed. Which mark separates things in a list?"],
  ["{P} likes red ___ blue and green berries. Which mark goes in the blank?",["A period .","A comma ,","A question mark ?","An exclamation mark !"],1,"List star!","Three colours are being listed. Which mark goes between things in a list?"],
  ["Which mark do you put at the end of a QUESTION?",["A period .","An exclamation mark !","A question mark ?","A comma ,"],2,"Mark namer!","Its name tells you exactly what it is for."],
  ["Which mark separates the things in a LIST?",["A period .","A question mark ?","An exclamation mark !","A comma ,"],3,"List champ!","Think of writing: milk, eggs, bread. What sits between them?"],
  ["Which mark shows a big feeling, like surprise?",["An exclamation mark !","A period .","A question mark ?","A comma ,"],0,"Feeling finder!","Which mark would you use after shouting Look out?"],
  ["Which mark ends this sentence? The berry tasted sweet ___",["A question mark ?","A period .","An exclamation mark !","A comma ,"],1,"Punctuation pro!","Nobody is asking and nobody is shouting. Which mark ends a plain telling sentence?"],
  ["{P} saw birds ___ bugs and fish at the lake. Which mark goes in the blank?",["A period .","A question mark ?","A comma ,","An exclamation mark !"],2,"List genius!","Three kinds of animal are being listed. Which mark goes between things in a list?"],
  ["{P} chased the butterfly. What received the action?",["{P}","The tall grass","The warm wind","The butterfly"],3,"Action tracker!","{P} did the chasing. Now ask: what did {P} chase?"],
  ["The frog splashed the duck. Who got splashed?",["The duck","The frog","The pond","The reeds"],0,"Comprehension star!","The frog did the splashing. Now ask: who did the frog splash?"],
  ["{P} carried the heavy log. What received the action?",["{P}","The log","The forest","The path"],1,"Action ace!","{P} did the carrying. Now ask: what did {P} carry?"],
  ["Grandmother baked a pie. What received the action?",["Grandmother","The oven","The pie","The kitchen"],2,"Comprehension champ!","Grandmother did the baking. Now ask: what did she bake?"],
  ["The wave knocked over the sandcastle. What got knocked over?",["The wave","The seagulls","The driftwood","The sandcastle"],3,"Action detective!","The wave did the knocking. Now ask: what did the wave knock over?"],
  ["{P} washed the muddy boots. What received the action?",["The boots","{P}","The soapsuds","The washtub"],0,"Comprehension ace!","{P} did the washing. Now ask: what did {P} wash?"],
  ["The wind blew the hat away. What received the action?",["The wind","The hat","The sky","The street"],1,"Action star!","The wind did the blowing. Now ask: what did the wind blow away?"],
  ["Milo painted the fence. Who or what received the action?",["Milo","The paint","The fence","The brush"],2,"Comprehension genius!","Milo did the painting. Now ask: what did Milo paint?"],
  ["{P} tickled its trainer. Who received the action?",["{P}","The backpack","The doorway","The trainer"],3,"Action wizard!","{P} did the tickling. Now ask: who did {P} tickle?"],
  ["The kitten knocked the cup off the table. What got knocked?",["The cup","The kitten","The table","The floor"],0,"Comprehension whiz!","The kitten did the knocking. Now ask: what did the kitten knock off?"],
  ["Dad folded the laundry. What received the action?",["Dad","The laundry","The basket","The shelf"],1,"Action hero!","Dad did the folding. Now ask: what did Dad fold?"],
  ["{P} pushed the heavy door. What received the action?",["{P}","The handle","The door","The room"],2,"Comprehension hero!","{P} did the pushing. Now ask: what did {P} push?"],
  ["The rain soaked the picnic blanket. What got soaked?",["The rain","The sunshine","The basket","The blanket"],3,"Action champ!","The rain did the soaking. Now ask: what did the rain soak?"],
  ["A joining word connects two ideas. {P} was tired, ___ it kept running.",["but","and","or","because"],0,"Joining word pro!","The second part is a surprise after the first. Which joining word warns you a surprise is coming?"],
  ["{P} ate a berry ___ drank some water.",["but","and","so","because"],1,"Joining word star!","Both parts happen. Which joining word simply adds the second part to the first?"],
  ["{P} ran fast ___ it wanted to win.",["and","but","because","or"],2,"Reason finder!","The second part tells you WHY it happened. Which joining word gives a reason?"],
  ["Do you want a berry ___ a nut?",["and","so","because","or"],3,"Choice champ!","You have to pick just one. Which joining word offers a choice?"],
  ["It started to rain, ___ {P} went inside.",["so","and","but","because"],0,"Result ace!","The first part made the second part happen. Which joining word shows a result?"],
  ["{P} looked everywhere, ___ it could not find the ball.",["and","but","or","because"],1,"Joining word ace!","The second part is a surprise after the first. Which joining word warns you a surprise is coming?"],
  ["We packed snacks ___ water for the trip.",["but","so","and","because"],2,"Joining word champ!","Both parts happen. Which joining word simply adds the second part to the first?"],
  ["{P} wore a coat ___ it was cold outside.",["and","but","or","because"],3,"Reason star!","The second part tells you WHY it happened. Which joining word gives a reason?"],
  ["Should we walk ___ ride our bikes?",["or","but","and","because"],0,"Choice star!","You have to pick just one. Which joining word offers a choice?"],
  ["The bus was late, ___ we waited a long time.",["and","so","but","because"],1,"Result star!","The first part made the second part happen. Which joining word shows a result?"],
  ["{P} is small, ___ it is very strong.",["and","or","but","because"],2,"Joining word genius!","The second part is a surprise after the first. Which joining word warns you a surprise is coming?"],
  ["{P} sat down ___ closed its eyes.",["but","so","because","and"],3,"Joining word wizard!","Both parts happen. Which joining word simply adds the second part to the first?"],
  ["The lamp went out ___ the bulb broke.",["because","and","but","or"],0,"Reason ace!","The second part tells you WHY it happened. Which joining word gives a reason?"],
  ["Which word is a NOUN?",["garden","sneaky","wander","loudly"],0,"Noun spotter!","A noun names a person, a place, or a thing. Which one is a place where flowers grow?"],
  ["In 'The little puppy barked loudly,' which word is the NOUN?",["little","puppy","barked","loudly"],1,"Noun finder!","A noun names a person, a place, or a thing. Which word is the animal?"],
  ["Which word is a NOUN?",["gently","sparkly","pencil","hop"],2,"Noun hero!","A noun names a person, a place, or a thing. Which one could you hold in your hand?"],
  ["Which word is a VERB?",["blanket","tall","green","jump"],3,"Verb pro!","A verb is an action, something you can DO. Which one could you act out?"],
  ["In 'The kids laughed at the silly clown,' which word is the VERB?",["laughed","kids","silly","clown"],0,"Verb spotter!","A verb is an action, something you can DO. What did the kids DO?"],
  ["{P} splashed in the cool river. Which word is the VERB?",["river","splashed","cool","in"],1,"Verb hero!","A verb is an action, something you can DO. What did {P} DO?"],
  ["Which word is an ADJECTIVE?",["jump","table","sticky","sing"],2,"Adjective pro!","An adjective describes something. Which word tells you WHAT KIND?"],
  ["In 'A sleepy owl hooted softly,' which word is the ADJECTIVE?",["owl","hooted","softly","sleepy"],3,"Adjective spotter!","An adjective describes something. Which word tells you what the owl was like?"],
  ["{P} found a giant mushroom. Which word is the ADJECTIVE?",["giant","found","mushroom","a"],0,"Adjective hero!","An adjective describes something. Which word tells you what the mushroom was like?"],
  ["Which mark ends this sentence? Can {P} come and play ___",["A period .","A question mark ?","An exclamation mark !","A comma ,"],1,"Punctuation star!","This sentence is asking something. Which mark do you use when you ask?"],
  ["Which mark ends this sentence? {P} lives near the lake ___",["A question mark ?","An exclamation mark !","A period .","A comma ,"],2,"Punctuation ace!","This one just tells you something. Which mark ends a telling sentence?"],
  ["Which mark ends this sentence? Look, a shooting star ___",["A period .","A question mark ?","A comma ,","An exclamation mark !"],3,"Punctuation champ!","Say it out loud. It bursts out, so which mark shows a big feeling?"],
  ["{P} saw a cat ___ a dog and a goat. Which mark goes in the blank?",["A comma ,","A period .","A question mark ?","An exclamation mark !"],0,"List pro!","Three animals are being listed. Which mark goes between things in a list?"],
  ["Which mark ends this sentence? What is your favorite color ___",["A period .","A question mark ?","A comma ,","An exclamation mark !"],1,"Punctuation whiz!","Somebody wants an answer. Which mark do you use when you ask?"],
  ["{P} kicked the ball. What received the action?",["{P}","The grass","The ball","The goal"],2,"Action spotter!","{P} did the kicking. Now ask: what did {P} kick?"],
  ["Mom hugged the baby. Who received the action?",["Mom","The blanket","The crib","The baby"],3,"Comprehension pro!","Mom did the hugging. Now ask: who did Mom hug?"],
  ["The dog chewed the shoe. What got chewed?",["The shoe","The dog","The rug","The bone"],0,"Action finder!","The dog did the chewing. Now ask: what did the dog chew?"],
  ["{P} opened the gift. What received the action?",["{P}","The gift","The ribbon","The party"],1,"Comprehension spotter!","{P} did the opening. Now ask: what did {P} open?"],
  ["The girl caught the fish. What received the action?",["The girl","The boat","The fish","The net"],2,"Action pro!","The girl did the catching. Now ask: what did she catch?"],
  ["{P} was hungry, ___ it ate a snack.",["but","or","because","so"],3,"Result pro!","The first part made the second part happen. Which joining word shows a result?"],
  ["{P} wanted to swim, ___ the pool was closed.",["but","and","so","or"],0,"Surprise spotter!","The second part is a surprise after the first. Which joining word warns you a surprise is coming?"],
  ["{P} smiled ___ it got a new toy.",["or","because","but","so"],1,"Reason pro!","The second part tells you WHY it happened. Which joining word gives a reason?"],
  ["Would you like red ___ blue?",["and","but","or","so"],2,"Choice pro!","You have to pick just one. Which joining word offers a choice?"],
  ["{P} jumped ___ spun around.",["but","or","because","and"],3,"Joining word hero!","Both parts happen. Which joining word simply adds the second part to the first?"],
  ["The ice melted ___ the sun was hot.",["because","or","but","and"],0,"Reason hero!","The second part tells you WHY it happened. Which joining word gives a reason?"],
  ["It was dark, ___ {P} turned on a light.",["but","so","or","because"],1,"Result hero!","The first part made the second part happen. Which joining word shows a result?"],
],
},
science:{
1:[
  ["What animal hops and has long ears?",["Rabbit","Turtle","Monkey","Beaver"],0,"Animal detective!","Which animal is known for hopping?"],
  ["How many legs does a dog have?",["2","4","6","8"],1,"Animal expert!","Count the legs on a dog!"],
  ["What does {P} use its EYES for?",["Hearing","Seeing","Smelling","Tasting"],1,"Body scientist!","What do you use to watch TV?"],
  ["What does the sun give {P}?",["Light and warmth","Rain and clouds","Snow and frost","Wind and dust"],0,"Sun scientist!","Step outside on a sunny day — what do you feel?"],
  ["Which animal lives in water?",["Cat","Dog","Fish","Rabbit"],2,"Habitat genius!","Which animal has fins and breathes underwater?"],
  ["What does {P} use its EARS for?",["Seeing","Tasting","Hearing","Smelling"],2,"Senses expert!","What do you use to listen to music?"],
  ["What color is the sky on a sunny day?",["Green","Red","Blue","Purple"],2,"Sky watcher!","Look up outside on a sunny day!"],
  ["Which animal can FLY?",["Dog","Fish","Bird","Frog"],2,"Nature explorer!","Which animal has feathers and wings?"],
  ["What does {P} breathe?",["Water","Air","Food","Dirt"],1,"Body scientist!","What fills your lungs when you breathe in?"],
  ["Which animal says MEOW?",["Dog","Cat","Cow","Duck"],1,"Animal sounds ace!","Which animal makes this sound: meow!"],
  ["What do plants need to grow?",["Toys","Sunlight","Pillows","Music"],1,"Plant scientist!","Plants make food from something that shines down from the sky. What is it?"],
  ["How many legs does a spider have?",["4","6","8","10"],2,"Bug scientist!","Count the legs on a spider — more than a dog!"],
  ["What does {P} use its NOSE for?",["Seeing","Hearing","Smelling","Tasting"],2,"Senses explorer!","What do you use to smell flowers?"],
  ["Which animal has webbed feet for swimming?",["Cat","Duck","Horse","Rabbit"],1,"Swim scientist!","Which animal has webbed feet for paddling?"],
  ["What falls from the sky when it rains?",["Water drops","Sand grains","Dry leaves","Tiny rocks"],0,"Weather watcher!","What do you see falling on a rainy day?"],
  ["Which body part does {P} use to TASTE food?",["Tongue","Eyelid","Eardrum","Nostril"],0,"Taste scientist!","Which part is inside your mouth and can tell sweet from sour?"],
  ["What does a dog need to stay alive?",["Water and food","Toys and games","Music and TV","Hats and coats"],0,"Animal needs ace!","What do all living things need?"],
  ["Which animal builds a web?",["Spider","Beetle","Parrot","Rabbit"],0,"Bug explorer!","Which small creature spins a web?"],
  ["What type of weather has snowflakes?",["Rain","Sunshine","Snow","Wind"],2,"Weather expert!","What cold white stuff falls in winter?"],
  ["How many legs does an insect have?",["4","6","8","10"],1,"Insect scientist!","Count the legs on an ant or a bee — insects all have the same number."],
  ["What does {P} use its SKIN for?",["Touching and feeling","Seeing and looking","Hearing and sounds","Tasting and chewing"],0,"Touch expert!","What lets you feel if something is hot or cold?"],
  ["Which animal lays eggs?",["Dog","Cat","Bird","Horse"],2,"Animal expert!","Which animal hatches from an egg?"],
  ["What do plants get from the sun?",["Rain","Snow","Sunlight","Lightning"],2,"Plant needs star!","What do plants need to make their food?"],
  ["Which type of weather is windy with lightning?",["Snow","Sunshine","Storm","Drizzle"],2,"Storm watcher!","Which weather is loud and flashy?"],
  ["{P} pushed a rock and it rolled away. What did {P} do?",["Pulled it","Lifted it","Pushed it","Threw it"],2,"Push/pull star!","When you push something, you move it away from you!"],
  ["Which animal hops on lily pads?",["Fish","Frog","Bird","Snake"],1,"Animal mover!","Which animal jumps from pad to pad in a pond?"],
  ["What color is the sun in the daytime?",["Blue","Red","Yellow","Green"],2,"Sun scientist!","It is the same color as a lemon."],
  ["Which animal has feathers?",["Dog","Fish","Bird","Cat"],2,"Bird scientist!","Which animal wears feathers instead of fur?"],
  ["{P} pulled a wagon full of berries. What did {P} do to the wagon?",["Pushed it","Pulled it","Kicked it","Threw it"],1,"Pull scientist!","When you pull something, you bring it toward you!"],
  ["What does {P} need to eat and drink to stay healthy?",["Food and water","Paint and ink","Songs and fun","Rocks and mud"],0,"Health scientist!","What does your body need every day?"],
  ["Which animal lives underground?",["Bird","Fish","Mole","Eagle"],2,"Habitat expert!","Which animal digs tunnels to live?"],
  ["What changes color and falls off trees in autumn?",["Snow","Rocks","Leaves","Feathers"],2,"Autumn scientist!","What changes color and falls in fall?"],
  ["{P} flies a kite. What does the wind do to it?",["Pulls it down","Lifts it up","Buries it","Stops it"],1,"Wind explorer!","What does the wind help a kite do?"],
  ["Which animal has a shell?",["Turtle","Rabbit","Parrot","Badger"],0,"Animal armor ace!","Which animal carries its home on its back?"],
  ["What is ice made from?",["Snow","Water","Air","Dirt"],1,"States scientist!","Put a cup in the freezer overnight. What was in it before it froze?"],
  ["Which big cat has orange and black stripes?",["Lion","Tiger","Cheetah","Leopard"],1,"Animal expert!","This big cat has bold stripes, not spots!"],
  ["Which animal gives us milk?",["Dog","Cow","Bird","Fish"],1,"Farm scientist!","Which farm animal gives us milk to drink?"],
  ["What happens to a puddle on a hot sunny day?",["It dries up","It gets bigger","It freezes","It turns red"],0,"Evaporation star!","What happens when the sun heats up water?"],
  ["Which sense helps {P} hear music?",["Hearing","Eyesight","Smelling","Tasting"],0,"Senses ace!","What sense do you use to listen to your favorite song?"],
  ["What do bees collect from flowers?",["Water","Nectar","Leaves","Dirt"],1,"Bee scientist!","What sticky sweet stuff do bees gather?"],
  ["Which pond animal catches bugs with its tongue?",["Dog","Fish","Frog","Bird"],2,"Frog expert!","Which jumping animal catches bugs with its tongue?"],
  ["What do we call the white stuff that falls in winter?",["Rain","Hail","Snow","Fog"],2,"Winter watcher!","What cold white fluffy stuff falls from the sky in winter?"],
  ["What is the moon?",["A large rock in the sky","A ball of fire","A cloud that glows","The sun seen at night"],0,"Space scientist!","The moon is a big round rock that orbits Earth!"],
  ["What kind of weather is very hot and bright?",["Rainy","Cloudy","Snowy","Sunny"],3,"Weather watcher!","What kind of weather makes you want to wear sunscreen?"],
  ["Which body part helps {P} SEE?",["Ears","Eyes","Nose","Mouth"],1,"Senses star!","What do you use to look at the world?"],
  ["Which animal can change its color to hide?",["Chameleon","Elephant","Squirrel","Kangaroo"],0,"Animal magic!","Which reptile changes colors to blend in?"],
  ["What comes out of a cloud when it rains?",["Snow","Water","Ice","Fire"],1,"Cloud scientist!","What do clouds release when they get heavy?"],
  ["Which of these is a living thing?",["Rock","Water","Tree","Sand"],2,"Living or not!","Which one grows and needs food and water?"],
  ["What do we call the daytime sky with no clouds?",["Clear and blue","Grey and cloudy","Dark and stormy","Wet and rainy"],0,"Sky watcher!","What do you see when the sky has no clouds?"],
  ["{P} drops these in water. Which one FLOATS?",["Rock","Metal coin","Wood","Stone"],2,"Float scientist!","Which material is light enough to float?"],
],
2:[
  ["{P} waters a plant. Which part drinks the water from the soil?",["Leaves","Flower","Roots","Stem"],2,"Plant scientist!","Which part grows down underneath the ground?"],
  ["Where does a black bear live?",["Ocean","Desert","Forest","Sky"],2,"Habitat expert!","Black bears live among the trees."],
  ["What do rabbits eat?",["Carrots","Beetles","Pebbles","Seaweed"],0,"Animal diet expert!","What do you give a bunny to eat?"],
  ["Which season has the MOST sunshine and warmest weather?",["Winter","Fall","Spring","Summer"],3,"Season scientist!","Which season is the hottest and sunniest?"],
  ["Where do penguins live?",["Ice and snow","Hot sand","Jungle","Treetops"],0,"Habitat champion!","Where is it very very cold?"],
  ["What do butterflies eat?",["Nectar from flowers","Seeds from grasses","Leaves from bushes","Roots from the soil"],0,"Nature expert!","What do you see butterflies sipping from?"],
  ["In which direction does the sun move across the sky each day?",["North to south","East to west","West to east","Up and down"],1,"Sun path star!","The sun rises in the east and sets in the west — so it moves...?"],
  ["Where does a fish live?",["Desert","Forest","Water","Sky"],2,"Habitat genius!","Where do you see fish swimming?"],
  ["What do cows eat?",["Meat","Fish","Grass","Rocks"],2,"Farm scientist!","What do cows munch on in fields?"],
  ["What season has falling leaves?",["Spring","Summer","Fall","Winter"],2,"Season expert!","Think about the season when trees drop their leaves and it gets cooler."],
  ["What causes sound?",["Vibrating objects","Glowing objects","Freezing objects","Floating objects"],0,"Sound scientist!","Touch your throat while you hum. Feel that fast shaking? That is how sound is made."],
  ["A baby cat is called a ___.",["Kitten","Piglet","Gosling","Puppy"],0,"Baby animal ace!","What do we call a baby cat?"],
  ["What do webbed feet help a duck do?",["Swim in water","Climb tall trees","Dig deep holes","Run very fast"],0,"Adaptation star!","Webbed feet work like flippers. Where do people wear flippers?"],
  ["When does the sun RISE?",["At night","In the morning","In the afternoon","At midnight"],1,"Sun pattern ace!","When do you first see the sun each day?"],
  ["A baby dog is called a ___.",["Kitten","Cub","Pup","Calf"],2,"Baby animal star!","What do we call a baby dog?"],
  ["Why can't {P} see in a completely dark room?",["Objects can only be seen when there is light","Objects shrink away when the lights go out","Objects become invisible in the dark","Objects move around once the room gets dark"],0,"Light scientist!","What do you need to see anything?"],
  ["What helps a bird fly?",["Strong legs","Wide wings","Sharp claws","Long neck"],1,"Adaptation genius!","What body part does a bird use to fly?"],
  ["When does the sun SET?",["In the morning","At noon","In the evening","At midnight"],2,"Sun pattern star!","When does the sky turn orange and red?"],
  ["A baby bear is called a ___.",["Pup","Kitten","Cub","Calf"],2,"Baby animal expert!","What do we call a baby bear?"],
  ["What part of a cactus stores water?",["Thick stem","Sharp spines","Small roots","Waxy flowers"],0,"Desert plant star!","The thick part of a cactus stores water!"],
  ["{P} listens carefully. Which one makes a SOUND?",["Silent whistle","Shaking rattle","Still triangle","Resting drum"],1,"Sound star!","Sound comes from something that is moving and shaking!"],
  ["A baby cow is called a ___.",["Pup","Cub","Calf","Kitten"],2,"Baby animal champ!","What do we call a baby cow?"],
  ["What does a bird's beak help it do?",["Pick up and eat food","Swim under the water","Dig long deep tunnels","Run very fast on land"],0,"Adaptation ace!","A bird uses its beak like a tool — for what?"],
  ["Does the sun rise in the EAST or the WEST?",["North","South","East","West"],2,"Direction star!","The sun sets in the WEST in the evening. It rises on the opposite side in the morning."],
  ["A baby horse is called a ___.",["Cub","Foal","Calf","Pup"],1,"Baby animal genius!","What do we call a baby horse?"],
  ["How can {P} make a drum louder?",["Hit it softer","Hit it harder","Don't touch it","Pour water on it"],1,"Sound scientist!","What happens when you hit harder — more or less vibration?"],
  ["What helps a fish breathe underwater?",["Lungs","Fins","Gills","Scales"],2,"Fish expert!","What body part lets fish breathe in water?"],
  ["Which comes FIRST each day — sunrise or sunset?",["Sunset","Sunrise","Same time","Neither"],1,"Sun order star!","Does the sun go up or down first?"],
  ["A baby frog starts as a ___.",["Egg then tadpole","Full-grown frog","Butterfly","Caterpillar"],0,"Life cycle star!","What hatches first from a frog's egg?"],
  ["When {P} plucks a guitar string, it makes sound because ___.",["It gets hot","It vibrates","It lights up","It gets cold"],1,"Vibration ace!","Sound comes from back-and-forth movement!"],
  ["What helps a polar bear stay warm?",["Thick fur and fat","Thin fur","Scales and shell","Feathers only"],0,"Adaptation champ!","What keeps a polar bear warm in icy weather?"],
  ["Where does the sun go at night?",["It's still there — Earth turned","It hides behind the dark clouds","It sinks into the deep ocean","It flies around to the moon"],0,"Earth science star!","The sun doesn't move — the Earth spins away from it!"],
  ["A baby duck is called a ___.",["Duckling","Gosling","Kitten","Piglet"],0,"Baby bird star!","What do we call a baby duck?"],
  ["When {P} hears a sound, what do its ears do?",["Feel the vibrations in the air","Make the sound themselves","Create light inside the room","Push the sound back outside"],0,"Ear scientist!","Ears sense the vibrations traveling through the air!"],
  ["What helps a monkey grip branches?",["Long tail and hands","Wide wings and tail","Thick fur and claws","Sharp beak and legs"],0,"Primate star!","What body parts help a monkey hang in trees?"],
  ["Which season comes after Spring?",["Fall","Winter","Summer","Spring again"],2,"Season ace!","Spring, then ___?"],
  ["A baby deer is called a ___.",["Pup","Cub","Fawn","Calf"],2,"Baby animal star!","What do we call a baby deer?"],
  ["What travels through the air to make sound?",["Vibrations","Sunbeams","Raindrops","Heat waves"],0,"Sound wave star!","When something vibrates, it sends ___ through the air!"],
  ["What helps a camel survive in the desert?",["Humps that store energy","Gills that filter sand","Claws that dig for ice","Wings that catch wind"],0,"Desert animal ace!","What does a camel carry on its back that helps it survive?"],
  ["Which season comes AFTER summer?",["Spring","Winter","Fall","Summer again"],2,"Season expert!","Summer, then ___?"],
  ["A baby chicken is called a ___.",["Cub","Chick","Pup","Calf"],1,"Baby bird champ!","What do we call a baby chicken?"],
  ["Why do fireflies glow?",["To communicate and attract mates","To keep their bodies warm at night","To scare away hungry predators","To light up the food they eat"],0,"Bioluminescence star!","Fireflies flash their light to send messages!"],
  ["What does a chameleon do to hide from enemies?",["Runs very fast","Changes its color","Digs underground","Plays dead"],1,"Adaptation genius!","Chameleons blend in with leaves and branches. How could they match them?"],
  ["When is it darkest outside?",["In the middle of the night","Just as the sun comes up","At noon when sun is high","Right as the sun goes down"],0,"Day/night star!","When is the sun completely gone from the sky?"],
  ["A baby kangaroo is called a ___.",["Pup","Joey","Cub","Calf"],1,"Marsupial ace!","Baby kangaroos live in their mom's pouch!"],
  ["How does a snake move without legs?",["Wiggles and slithers","Hops and bounces high","Flies and glides along","Rolls and tumbles over"],0,"Snake scientist!","How does a legless snake get around?"],
  ["What keeps a turtle safe from predators?",["Fast legs","Hard shell","Sharp teeth","Long neck"],1,"Turtle expert!","What body armor does a turtle have?"],
  ["Which is a NOCTURNAL animal — active at night?",["Eagle","Owl","Parrot","Bee"],1,"Nocturnal star!","Which animal hunts and flies at night?"],
  ["A baby whale is called a ___.",["Pup","Cub","Calf","Joey"],2,"Marine mammal ace!","What do we call a baby whale?"],
  ["A baby dog grows up. What does the puppy share with the grown-up dog?",["Same body parts and features","Exactly the same colors and spots","Exactly the same size and weight","Wings and feathers"],0,"Baby animal champ!","A puppy and a dog both have 4 legs, fur and a tail. What do they share?"],
  ["What do tadpoles grow into?",["Fish","Birds","Frogs","Snakes"],2,"Life cycle expert!","A tadpole lives in water and grows up to be a..."],
  ["Where does a baby bird come from?",["A pond","An egg","A flower","A cloud"],1,"Life cycle star!","What breaks open when a baby bird hatches?"],
],
3:[
  ["What happens to a caterpillar when it grows up?",["It becomes a butterfly","It becomes a dragonfly","It becomes a beetle","It stays the same size"],0,"Life cycle genius!","Think about what a caterpillar turns into!"],
  ["Why do leaves change color in the fall?",["Days get shorter and colder","Days get longer and hotter","Rain washes the green away","The wind paints them brown"],0,"Science champion!","Think about how fall weather is different from summer."],
  ["What happens to water when it gets very cold?",["It disappears","It turns red","It turns to ice","It turns to steam"],2,"Freezing expert!","Think about what happens to water in a freezer!"],
  ["Which season comes after winter?",["Summer","Fall","Spring","Winter"],2,"Season scientist!","Winter, then ___?"],
  ["Why do many birds fly away to warmer places in winter?",["To find warmer weather","To find deeper snow","To sleep in the cold","To swim in icy water"],0,"Bird expert!","What do birds need when it gets really cold?"],
  ["What happens to a plant if it gets no sunlight?",["It stops growing and wilts","It grows much taller and faster","It turns a bright pink color","It makes many more flowers"],0,"Plant scientist!","Plants need sunlight — what happens without it?"],
  ["Why does {P} wear a coat in winter?",["They look nice","To stay warm in the cold","To keep dry from spring rain","To block the summer sun"],1,"Season genius!","What does winter feel like outside?"],
  ["A seed grows into a ___.",["Rock","Cloud","Plant","River"],2,"Plant life cycle!","What sprouts from a seed in the ground?"],
  ["Which word describes something HARD?",["Fluffy","Squishy","Solid rock","Soft pillow"],2,"Material scientist!","A rock is hard — not soft or fluffy!"],
  ["{P} melts some ice. Is that REVERSIBLE — can it be undone?",["Yes — it can refreeze","No — the ice is gone for good","Only if you boil it first","No — it turns into a gas"],0,"States scientist!","Ice melts to water and water can freeze back to ice!"],
  ["What do plants need MOST to make their food?",["Sunlight, water, and air","Sugar, salt, and sand","Music, wind, and rain","Soil, rocks, and stones"],0,"Photosynthesis star!","Plants use sun, water, and air to make energy!"],
  ["Which is a FAST Earth event?",["An earthquake","Canyon forming","Mountain growing","Fossil forming"],0,"Earth science ace!","Which happens in seconds — not thousands of years?"],
  ["Which word describes something ROUGH?",["Rough sandpaper","Smooth glass jar","Soft cotton ball","Slippery wet ice"],0,"Texture scientist!","Rough means bumpy — like sandpaper!"],
  ["{P} watches a piece of paper burn. Is that REVERSIBLE?",["No — you can't unburn paper","Yes — the ash can turn back","Yes — water brings it back","Yes — ash always regrows"],0,"Change scientist!","Once paper burns, can you get it back?"],
  ["Which animal lives in the ocean all the time?",["Polar bear","Dolphin","Camel","Eagle"],1,"Habitat genius!","Which animal spends its whole life in the salty sea?"],
  ["Which word describes something BENDY?",["Hard rock","Stiff board","Rubber hose","Solid metal"],2,"Property scientist!","Bendy means it can bend without breaking!"],
  ["{P} mixes two paint colors. Is that REVERSIBLE?",["No — mixed colors are hard to separate","Yes — the colors separate as they dry","Yes — stirring backward unmixes them","Yes — a filter pulls them apart again"],0,"Change expert!","Once you mix paints, can you easily get the separate colors back?"],
  ["Which animal lives in the DESERT?",["Penguin","Camel","Dolphin","Frog"],1,"Desert habitat ace!","Which animal is built for hot, dry, sandy places?"],
  ["Which property describes a SPONGE?",["Hard and stiff","Smooth and slippery","Soft and absorbent","Rough and sharp"],2,"Material ace!","Squeeze a wet sponge and water comes out. Which words mean it is squishy and soaks up water?"],
  ["{P} folds a paper airplane. Is that REVERSIBLE?",["Yes — you can unfold it","No — it changes forever","No — folds never come out","No — paper stays folded"],0,"Reversible star!","Can you unfold a paper airplane back to flat paper?"],
  ["Which animal would {P} find in the ARCTIC?",["Polar bear","Sand lizard","Tall giraffe","Green frog"],0,"Cold habitat star!","Which animal has thick white fur for icy places?"],
  ["Which word describes GLASS?",["Soft and squishy","Rough and scratchy","Smooth and hard","Fluffy and warm"],2,"Material scientist!","Glass is hard and has a smooth surface!"],
  ["{P} cooks an egg. Is that REVERSIBLE?",["No — you can't uncook an egg","Yes — it can uncook slowly","Yes — freezing undoes it","Yes — cold water uncooks it"],0,"Cooking scientist!","Once an egg is cooked, can you turn it raw again?"],
  ["Which animal lives in a FOREST?",["Camel","Dolphin","Deer","Penguin"],2,"Forest habitat ace!","Which animal runs through the woods and eats plants?"],
  ["Which is a SLOW Earth event?",["Mountains forming over millions of years","A volcano erupting in one single day","A thunderstorm passing by in a few hours","An earthquake shaking the ground briefly"],0,"Earth time star!","Which change takes millions of years?"],
  ["Which word describes COTTON?",["Hard and stiff","Rough and scratchy","Soft and fluffy","Heavy and solid"],2,"Material champ!","Think of a cotton ball. How does it feel in your hand?"],
  ["{P} freezes juice into ice pops. Is that REVERSIBLE?",["Yes — the ice pops can melt back to juice","No — the juice is gone for good and cannot return","No — freezing changes juice forever","No — the ice pops turn into plain water"],0,"Freeze scientist!","Frozen juice can melt back to...?"],
  ["Which animal would {P} find in the RAINFOREST?",["Polar bear","Camel","Toucan","Penguin"],2,"Rainforest star!","Which colorful bird with a big beak lives in the jungle?"],
  ["What property does a BRICK have?",["Soft and squishy","Bendy and stretchy","Hard and rough","Smooth and silky"],2,"Building scientist!","A brick is hard and feels bumpy and rough!"],
  ["{P} tears a sheet of paper. Is that REVERSIBLE?",["No — you can't easily untear it","Yes — it's easy to undo by hand","Yes — the paper melts back together","Yes — torn paper grows back"],0,"Change ace!","Once paper is torn, can you put it back perfectly?"],
  ["Which animal needs SALTWATER to survive?",["Sea turtle","Field deer","House cat","Wild rabbit"],0,"Ocean habitat ace!","Which animal lives in the salty sea?"],
  ["Which happens QUICKLY — in hours or days?",["Fossil forming","A volcano erupting","Canyon forming slowly","A mountain growing"],1,"Geology star!","Which changes the land in hours or days?"],
  ["Which word describes a RUBBER BAND?",["Bendy and stretchy","Hard and very stiff","Rough and quite sharp","Heavy and very solid"],0,"Stretchy scientist!","A rubber band can stretch and snap back!"],
  ["{P} stirs sugar into water until it disappears. Is that REVERSIBLE?",["Yes — evaporate the water and sugar is left","No — the sugar is gone forever and cannot return","No — sugar turns into water for good","No — you can never get the sugar back again"],0,"Dissolving star!","If you evaporate the water, what is left behind?"],
  ["Which animal lives in BOTH water AND on land?",["Fish","Frog","Shark","Dolphin"],1,"Amphibian star!","Which animal hops on land but also swims in ponds?"],
  ["Which word describes SANDPAPER?",["Smooth and silky","Rough and scratchy","Soft and fluffy","Bendy and stretchy"],1,"Texture ace!","Sandpaper feels rough because of tiny hard particles!"],
  ["{P} drops an egg and it cracks. Is that REVERSIBLE?",["No — broken shells don't go back","Yes — you can unbreak it again","Yes — the shell melts together","Yes — freezing puts it back together again"],0,"Breaking scientist!","Once a shell is broken, can you make it whole again?"],
  ["Which animal would {P} find in the GRASSLANDS?",["Penguin","Camel","Polar bear","Zebra"],3,"Savanna star!","Which striped animal roams the wide grassy plains?"],
  ["Which property tells us if something is HEAVY or LIGHT?",["Color","Texture","Weight","Temperature"],2,"Property detective!","Which property — how much does it weigh?"],
  ["{P} bakes a loaf of bread. Is that REVERSIBLE?",["No — you can't turn bread back to dough","Yes — you can unbake it in a freezer","Yes — adding water makes dough again","Yes — the yeast reverses it all"],0,"Baking scientist!","Once bread is baked, can you get the dough back?"],
  ["Which animal lives in grasslands and digs burrows?",["Polar bear","Prairie dog","Penguin","Toucan"],1,"Grassland burrower!","Which small animal digs tunnels in the grass?"],
  ["Which material floats in water?",["Light wood","Iron nail","Heavy rock","Glass marble"],0,"Float scientist!","Which material is light enough to float?"],
  ["{P} watches a puddle dry up in the sun. Is that REVERSIBLE — can the water come back?",["Yes — vapor can condense back to water","No — the water is gone forever and for good","No — the puddle turned into dry air","No — water can never come back again"],0,"Water cycle star!","Water vapor can cool and turn back into water — condensation!"],
  ["Which animal lives on ICE and swims in freezing water?",["Polar bear","Desert camel","Kangaroo","Bengal tiger"],0,"Arctic ace!","Which large white bear swims in freezing Arctic water?"],
  ["Which word describes a FEATHER?",["Heavy and hard","Rough and scratchy","Light and soft","Stiff and solid"],2,"Bird scientist!","Think of a feather floating down slowly. How does it feel?"],
  ["Which Earth event happens in DAYS — not millions of years?",["A hurricane striking","Canyon erosion","A mountain growing taller","A fossil forming"],0,"Weather science!","Which weather event can form and hit in days?"],
  ["{P} melts a crayon. Is that REVERSIBLE?",["Yes — it can cool and harden back","No — the wax is gone for good","No — melting changes wax forever","No — it turns into a gas cloud"],0,"Wax scientist!","Melted wax can cool and become solid again!"],
  ["Which animal uses ECHOLOCATION — sound to find its way?",["Eagle","Bat","Frog","Rabbit"],1,"Sound navigator!","Which flying mammal uses sound to navigate in the dark?"],
  ["Which word describes a ROCK?",["Soft and bendy","Hard and heavy","Light and fluffy","Stretchy and squishy"],1,"Rock scientist!","Try to squish a rock in your hand. What happens?"],
  ["Which word describes a PILLOW?",["Hard and rough","Sharp and stiff","Soft and squishy","Heavy and solid"],2,"Pillow scientist!","Think about resting your head at bedtime. How does it feel?"],
  ["Which material would make the best RAINCOAT?",["Paper","Cotton","Wool","Plastic"],3,"Waterproof star!","Which one lets the rain roll right off instead of soaking in?"],
  ["Which of these is BENDY?",["A pipe cleaner","A glass cup","A brick","A rock"],0,"Bendy scientist!","Which one could you twist into a shape with your fingers?"],
  ["Which material can you SEE THROUGH?",["Wood","Clear glass","Metal","Brick"],1,"See-through star!","Which one do we put in windows so we can look outside?"],
  ["{P} boils water and it turns to steam. Is that REVERSIBLE?",["No — the water is gone forever","No — steam can never cool down","Yes — steam can cool back into water","No — boiling changes water for good"],2,"Steam scientist!","Think about a cold mirror in a steamy bathroom. What forms on it?"],
  ["{P} builds a tower out of blocks. Is that REVERSIBLE?",["No — the blocks are stuck forever","No — the blocks turn into one piece","No — blocks can't be moved again","Yes — you can take the blocks apart"],3,"Builder scientist!","Could you knock it down and have the same blocks as before?"],
  ["{P} toasts a slice of bread. Is that REVERSIBLE?",["No — toast can't turn back into bread","Yes — cooling it makes soft bread","Yes — water turns it back","Yes — the freezer untoasts it"],0,"Toast scientist!","Once bread turns brown and crunchy, can you make it soft and white again?"],
  ["{P} squishes clay into a ball. Is that REVERSIBLE?",["No — clay stays a ball forever","Yes — it can be squished into a new shape","No — the clay turns hard at once","No — squishing breaks clay apart"],1,"Clay scientist!","Could you roll it flat again with your hands?"],
  ["{P} lights a candle and it burns down. Is that REVERSIBLE?",["Yes — the candle grows back","Yes — blowing it out undoes it","No — burned wax can't come back","Yes — cold air rebuilds it"],2,"Fire scientist!","Once wax burns up, can you get the tall candle back?"],
  ["What does a plant use its ROOTS for?",["To make flowers","To catch sunlight","To make seeds","To drink water from the soil"],3,"Root scientist!","Roots live under the ground. What is down there that a plant needs?"],
  ["What do a plant's LEAVES do?",["Catch sunlight to make food","Hold the plant in the ground","Drink water from deep soil","Scare away hungry animals"],0,"Leaf scientist!","Leaves spread out wide and face the sky. What are they reaching for?"],
  ["{P} puts a plant in a dark closet for weeks. What will happen?",["It will grow bigger and greener","It will get weak and droopy","It will grow bright flowers","It will stay just the same"],1,"Plant expert!","Plants need light to make food. What happens without any?"],
  ["Why can a cactus live in the DESERT?",["It needs lots of rain","It likes snowy winters","It stores water inside","It grows best in shade"],2,"Cactus expert!","The desert hardly ever gets rain. How could a plant save some for later?"],
  ["Which animal lives in a POND?",["Camel","Polar bear","Zebra","Duck"],3,"Pond habitat star!","Which animal paddles on the water with webbed feet?"],
  ["Which animal would {P} find in a SWAMP?",["Alligator","Camel","Polar bear","Zebra"],0,"Swamp star!","Which big reptile hides in warm, muddy water?"],
  ["Why does a polar bear have thick fur?",["To stay cool in the sun","To keep warm in the cold","To swim faster in lakes","To hide in green grass"],1,"Arctic expert!","Polar bears live where it is icy all year. What would they need?"],
  ["Which animal sleeps upside down in a CAVE?",["Rabbit","Horse","Bat","Duck"],2,"Cave star!","Which flying animal hangs by its feet in the dark?"],
  ["Why does a fish have GILLS?",["To walk on land","To fly high","To dig holes","To breathe underwater"],3,"Fish expert!","Fish stay in the water all the time. What do they still need to do?"],
  ["Which Earth event can happen in just a few minutes?",["A landslide","A river carving a canyon","A mountain wearing down","A cave slowly forming"],0,"Fast change star!","Which one could you watch happen all at once?"],
  ["Which Earth change takes a VERY long time?",["A lightning strike","A river carving a canyon","A tornado passing","A rock falling"],1,"Slow change star!","Which one takes so long that no person could watch it all?"],
  ["How does a big canyon form?",["An earthquake makes it in a day","A tornado digs it in an hour","A river wears the rock away slowly","People dig it with shovels"],2,"Canyon expert!","Water keeps rubbing on the same rock for millions of years."],
  ["Which one will a MAGNET stick to?",["A paper cup","A wooden spoon","A rubber ball","An iron nail"],3,"Magnet scientist!","Magnets stick to some kinds of metal."],
  ["Which would keep {P} WARM on a cold day?",["A wool sweater","A thin paper bag","A plastic cup","A metal spoon"],0,"Warmth scientist!","Which one is thick and fuzzy, the kind of thing you wear in winter?"],
  ["{P} leaves a chocolate bar in the hot sun. What happens?",["It freezes solid","It melts and gets soft","It turns into water","It grows bigger"],1,"Melting scientist!","Heat makes some solids turn soft and gooey."],
  ["What does a SEED need to start growing?",["Water and warmth","Ice and darkness","Sand and salt","Wind and snow"],0,"Seed scientist!","Think of a garden in spring after a rain."],
],
},
// Greek and Latin roots. Levels are Stella, Luna, and Sol; every level ends
// in a Gym. Only Stella is written so far.
roots:{
1:[
  ["The root SOL means…", ["Sun ☀️", "Moon 🌙", "Water 💧", "Fire 🔥"], 0, "Sunny thinking!", "Solar panels soak up light from the sky all day."],
  ["The root LUNA means…", ["Star ⭐", "Moon 🌙", "Sun ☀️", "Rock 🪨"], 1, "Moon master!", "Lunar rovers drive on the thing that glows at night."],
  ["The root STELLA means…", ["Tree 🌳", "Fish 🐟", "Star ⭐", "Rain 🌧️"], 2, "You shine!", "Stella twinkles in the night sky."],
  ["The root ASTRO means…", ["Star ⭐", "Shoe 👟", "Tooth 🦷", "Sound 🔊"], 0, "Out of this world!", "An astronaut flies up toward them."],
  ["The root AERO means…", ["Ground", "Air", "Ice", "Sand"], 1, "Flying high!", "Airplanes are also called aeroplanes."],
  ["Which root means SUN?", ["LUNA", "AQUA", "SOL", "GEO"], 2, "Root champ!", "Think of solar power."],
  ["Which root means MOON?", ["LUNA", "PYRO", "PED", "BIO"], 0, "Moon master!", "Think of a lunar landing."],
  ["Which root means STAR?", ["DENT", "STELLA", "AQUA", "PHON"], 1, "Star power!", "It sounds like a girl's name that means 'star.'"],
  ["An ASTRONAUT travels to the…", ["Ocean", "Stars and space", "Desert", "Jungle"], 1, "Blast off!", "ASTRO is a sky root."],
  ["A LUNAR eclipse happens to the…", ["Moon", "Ocean", "Mountains", "Wind"], 0, "Moon master!", "LUNA is the root in LUNAR."],
  ["SOLAR power comes from the…", ["Wind", "Ocean", "Sun", "Ground"], 2, "Sunny thinking!", "SOL is the root in SOLAR."],
  ["Something AERIAL is up in the…", ["Air", "Water", "Dirt", "Cave"], 0, "Flying high!", "AERO is hiding in AERIAL."],
  ["The root AQUA means…", ["Fire 🔥", "Water 💧", "Sun ☀️", "Rock 🪨"], 1, "Splash-tastic!", "Fish swim in an aquarium."],
  ["The root HYDRO means…", ["Water 💧", "Air 💨", "Star ⭐", "Life 🌱"], 0, "Splash-tastic!", "Firefighters hook hoses to a hydrant."],
  ["The root PYRO means…", ["Ice 🧊", "Moon 🌙", "Fire 🔥", "Tooth 🦷"], 2, "Hot stuff!", "Fire-type Pokémon love this root."],
  ["Which root means FIRE?", ["AQUA", "PYRO", "LUNA", "TERRA"], 1, "Hot stuff!", "Think of fireworks shows."],
  ["Which root means WATER?", ["PYRO", "SOL", "AQUA", "PED"], 2, "Splash-tastic!", "Fish live in an aquarium."],
  ["An AQUARIUM is full of…", ["Sand", "Water", "Fire", "Feathers"], 1, "Splash-tastic!", "AQUA is the root in AQUARIUM."],
  ["A fire HYDRANT gives firefighters…", ["Water", "Ladders", "Lights", "Hats"], 0, "Splash-tastic!", "HYDRO is hiding in HYDRANT."],
  ["The root GEO means…", ["Earth 🌍", "Moon 🌙", "Fire 🔥", "Sound 🔊"], 0, "Down to earth!", "Geography is learning about maps of our world."],
  ["The root TERRA means…", ["Sky", "Land", "Water", "Light"], 1, "Down to earth!", "A terrarium is a little garden with dirt inside."],
  ["The root BIO means…", ["Life", "Rock", "Star", "Fire"], 0, "Lively thinking!", "Biology is learning about living things."],
  ["The root ZOO means…", ["Food", "Animal", "Water", "Sun"], 1, "Wild thinking!", "Think of where you go to see lions and zebras."],
  ["Which root means EARTH?", ["GEO", "AERO", "LUNA", "PHON"], 0, "Down to earth!", "Think of geography and maps."],
  ["Which root means LIFE?", ["PYRO", "SOL", "BIO", "DENT"], 2, "Lively thinking!", "Think of biology."],
  ["A TERRARIUM is a tiny garden with…", ["Soil and plants", "Only water", "Only air", "Fire"], 0, "Down to earth!", "TERRA is the root in TERRARIUM."],
  ["GEOGRAPHY is learning about the…", ["Earth and its places", "Moon", "Ocean animals only", "Music"], 0, "Map master!", "GEO is the root in GEOGRAPHY."],
  ["The root PED means…", ["Hand ✋", "Foot 🦶", "Eye 👁️", "Ear 👂"], 1, "Step right up!", "You push bike pedals with them."],
  ["The root DENT means…", ["Tooth 🦷", "Hair 💇", "Nose 👃", "Knee 🦵"], 0, "Bright smile!", "A dentist checks them at your visit."],
  ["Which root means FOOT?", ["PED", "DENT", "BIO", "SOL"], 0, "Step right up!", "Think of bike pedals."],
  ["Which root means TOOTH?", ["AQUA", "DENT", "GEO", "LUNA"], 1, "Bright smile!", "Think of who cleans them at a checkup."],
  ["A DENTIST takes care of your…", ["Feet", "Teeth", "Hair", "Eyes"], 1, "Bright smile!", "DENT is the root in DENTIST."],
  ["You push bike PEDALS with your…", ["Hands", "Elbows", "Feet", "Nose"], 2, "Step right up!", "PED is the root in PEDALS."],
  ["The root PHON means…", ["Sound 🔊", "Light 💡", "Water 💧", "Foot 🦶"], 0, "Sound smart!", "Headphones let you listen to music."],
  ["The root PHOTO means…", ["Sound", "Dark", "Light", "Cold"], 2, "Bright idea!", "A camera catches it to make a picture."],
  ["The root TELE means…", ["Far away", "Very small", "Under water", "Very hot"], 0, "Far-out thinking!", "A telescope shows things a long, long way off."],
  ["The root MICRO means…", ["Huge", "Tiny", "Loud", "Fast"], 1, "Tiny but mighty!", "A microscope shows things too small to see."],
  ["The root MEGA means…", ["Tiny", "Quiet", "Huge", "Wet"], 2, "Mega smart!", "Mega Evolution makes a Pokémon bigger and stronger."],
  ["A MICROSCOPE helps you see things that are…", ["Very far away", "Very tiny", "Under the bed", "Very loud"], 1, "Tiny but mighty!", "MICRO is the root at the start."],
  ["A TELESCOPE helps you see things that are…", ["Very tiny", "Inside you", "Very far away", "Very hot"], 2, "Far-out thinking!", "TELE is the root at the start."],
  ["A PHOTO is made with…", ["Light", "Water", "Sound", "Wind"], 0, "Bright idea!", "Cameras need it to make a picture."],
  ["DINO means 'terrible' and SAUR means…", ["Bird", "Lizard", "Fish", "Bug"], 1, "Roar-some!", "Dinosaurs were giant reptiles."],
  ["Bulbasaur ends with SAUR. What does SAUR mean?", ["Flower", "Lizard", "Water", "Sun"], 1, "Roar-some!", "Dinosaurs end the same way."]
],
}
};
export function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}
// The difficulty ceiling is per subject: whatever tiers that subject actually
// authored in QB. Math has a 4th (Grade 3) because he outgrew the top of tier 3
// and pinned there with nothing harder left to give him; reading and science
// still stop at 3. Reading the ceiling off QB instead of a shared constant is
// what lets one subject grow without the other two needing a matching tier --
// adding a `4:[...]` to reading is enough to make it reachable, no other edit.
export const QLEVELS={};SUBS.forEach(sub=>{QLEVELS[sub]=Object.keys(QB[sub]).map(Number).sort((a,b)=>a-b);});
export function maxLevel(sub){const l=QLEVELS[sub];return l[l.length-1];}
export const QUEUES={};
SUBS.forEach(sub=>{QUEUES[sub]={};QLEVELS[sub].forEach(lv=>{QUEUES[sub][lv]=shuffle(QB[sub][lv].map((_,i)=>i));});});
export function recentIndexSet(sub,level){
  const s=new Set();
  (st.seen||[]).forEach(r=>{if(r.sub===sub&&r.lv===level)s.add(r.idx);});
  return s;
}
export function seenAge(sub,level,idx){
  const list=st.seen||[];
  for(let i=list.length-1;i>=0;i--){
    if(list[i].sub===sub&&list[i].lv===level&&list[i].idx===idx)return i;
  }
  return -1;
}
export function rememberSeen(q){
  const t=q&&q.tmpl;
  if(!t||!t.raw)return;
  if(!st.seen)st.seen=[];
  const item={sub:t.sub,lv:t.lv,idx:t.idx,q:t.raw[0]};
  st.seen=st.seen.filter(r=>!(r.sub===item.sub&&r.lv===item.lv&&r.idx===item.idx));
  st.seen.push(item);
  if(st.seen.length>RECENT_WINDOW)st.seen.splice(0,st.seen.length-RECENT_WINDOW);
}
export function pullFromBag(sub,level,idx){
  const q=QUEUES[sub]&&QUEUES[sub][level];
  if(!q)return;
  const at=q.indexOf(idx);
  if(at>=0)q.splice(at,1);
}
export function refillBag(sub,level){
  const order=shuffle(QB[sub][level].map((_,i)=>i));
  const recent=recentIndexSet(sub,level);
  // Don't open a new bag on a question he just saw, if any other is left.
  if(order.length>1&&recent.has(order[0])){
    const at=order.findIndex(i=>!recent.has(i));
    if(at>0)order.push(...order.splice(0,at));
  }
  QUEUES[sub][level]=order;
}
export function leastRecentIndex(sub,level,pool){
  let best=pool[0],bestAt=Infinity;
  pool.forEach(i=>{
    const at=seenAge(sub,level,i);
    const score=at<0?-1:at;
    if(score<bestAt){best=i;bestAt=score;}
  });
  return best;
}
export function pickIndex(sub,level){
  const recent=recentIndexSet(sub,level);
  if(!QUEUES[sub][level]||QUEUES[sub][level].length===0)refillBag(sub,level);
  const q=QUEUES[sub][level];
  const parked=[];
  let idx=null;
  while(q.length){
    const i=q.shift();
    if(!recent.has(i)){idx=i;break;}
    parked.push(i);
  }
  if(idx===null){
    const pool=parked.length?parked.slice():shuffle(QB[sub][level].map((_,i)=>i));
    idx=leastRecentIndex(sub,level,pool);
    const at=parked.indexOf(idx);
    if(at>=0)parked.splice(at,1);
  }
  parked.forEach(i=>{if(i!==idx&&q.indexOf(i)<0)q.push(i);});
  return idx;
}
export function pickBuiltIn(sub,level,pname){
  return serveQuestion(sub,level,pickIndex(sub,level),pname);
}
// One regular question in five, once the tier is past kindergarten, is drawn
// from an earlier bank. The count is a counter, not a dice roll: question
// 5, 10, 15… of the regular deals. Gym battles and Rematches are not regular
// deals, so they neither take a turn nor move the counter. The tier just
// below gets three of every five review picks. The other two are shared
// evenly across whatever is lower than that.
export function reviewSourceTier(level, which){
  const below=level-1;
  if(below<1)return level;
  const lower=[];
  for(let t=below-1;t>=1;t--)lower.push(t);
  if(!lower.length)return below;
  const slot=((which|0)%5+5)%5;
  if(slot<3)return below;
  return lower[(slot-3)%lower.length];
}
export function dealRegular(sub,pname){
  const level=st.stats[sub].level|0;
  if(level<=1)return pickBuiltIn(sub,level,pname);
  if(!st.reviewCount)st.reviewCount={};
  const n=(st.reviewCount[sub]|0)+1;
  st.reviewCount[sub]=n;
  if(n%5!==0)return pickBuiltIn(sub,level,pname);
  const q=pickBuiltIn(sub,reviewSourceTier(level,((n/5)|0)-1),pname);
  q.bankReview=true;
  return q;
}
// Everything random about a serving is rolled here, once, and kept on the question
// as `tmpl` -- so fillQuestion can redraw the same question with a different
// Pokemon's name (a mid-question switch) without reshuffling the options under him.
// `lv` and `idx` are its address in QB, which is what a Rematch is stored by.
export function serveQuestion(sub,level,idx,pname){
  const raw=QB[sub][level][idx];
  // Options are shuffled per serving. As authored, 95% of correct answers sit in
  // slots 1 and 2 of the 2x2 grid, so always tapping bottom-left scored 52.7%
  // first try (63.8% on math), and numeric options were sorted ascending with the
  // answer third-smallest 77% of the time. Both made position a better strategy
  // than reading. order[newSlot] is the index the option had as authored.
  const order=shuffle(raw[1].map((_,i)=>i));
  const cheer=Math.random()<CHEER_RATE?CHEERS[Math.floor(Math.random()*CHEERS.length)]:raw[3];
  return fillQuestion({sub,lv:level,idx,raw,order,cheer},pname);
}
export function fillQuestion(tmpl,pname){
  const {raw,order}=tmpl;
  const fill=s=>s.replace(/\{P\}/g,pname);
  return{
    subject:tmpl.sub,
    tmpl,
    question:fill(raw[0]),
    answers:order.map(i=>fill(raw[1][i])),
    correctIndex:order.indexOf(raw[2]),
    // fill() matters here: this was the one field that never ran through it, so
    // a {P} in an encouragement used to render as the literal text "{P}".
    encouragement:fill(tmpl.cheer),
    hint:fill(raw[4]),
  };
}
export function refillSubjectBag(){
  const bag=[];
  enabledSubjects().forEach(sub=>{for(let i=0;i<(SUBJECT_WEIGHTS[sub]||0);i++)bag.push(sub);});
  const b=shuffle(bag);
  // Don't let a new bag open with the subject the previous one closed on.
  if(b.length>1&&b[0]===lastSubject){
    const j=b.findIndex(s=>s!==lastSubject);
    if(j>0){[b[0],b[j]]=[b[j],b[0]];}
  }
  setSubjectBag(b);
}
// `choice` is what the player picked in the chooser. A single subject bypasses
// the bag entirely; the bag exists only to serve "mix". A choice the flag
// turned off never waits on that subject — it deals an enabled one instead.
export function nextSubject(choice){
  const on=enabledSubjects();
  const picked=activeSubject(choice);
  if(picked!==SUBJ_MIX){
    // Remembered, and the half-used bag dropped, so that switching back to mix
    // doesn't open on the subject he just spent twenty questions on.
    setLastSubject(picked);
    setSubjectBag([]);
    return picked;
  }
  while(subjectBag.length&&on.indexOf(subjectBag[0])<0)subjectBag.shift();
  if(subjectBag.length===0)refillSubjectBag();
  while(subjectBag.length&&on.indexOf(subjectBag[0])<0)subjectBag.shift();
  if(subjectBag.length===0)return on[0]; // every weight is 0 — misconfigured
  setLastSubject(subjectBag.shift());
  return lastSubject;
}
// A plain label for a missed question, for a parent. It does not affect
// which question is dealt or how it scores.
export function questionTopic(sub,stem){
  const s=String(stem||'');
  const l=s.toLowerCase();
  if(sub==='math'){
    if(/\bthen\b|and finds|and eats/.test(l))return 'Word problems with more than one step';
    if(/nickel|dime|quarter|cents?|dollar|\bchange\b/.test(l))return 'Money';
    if(/clock|:\d|hour|minute|o'clock|time is it/.test(l))return 'Telling time';
    if(/divided|how many each|what is half|equal slices|fraction|equal baskets|evenly|per basket|does each get/.test(l))return 'Dividing and fractions';
    if(/\d+\s*x\s*\d+|in each|nests with|boxes with \d+|bags of \d+|groups of|rows of \d+|a day for \d+/.test(l))return 'Multiplying';
    if(/shape|sides|corners|cube|sphere|cylinder|cone/.test(l))return 'Shapes';
    if(/\btens\b|\bones\b|\bhundreds\b|\bdigit\b|10 more|10 less|100 more|100 less/.test(l))return 'Place value';
    if(/\bodd\b|\beven\b/.test(l))return 'Odd and even';
    if(/count by|comes after|comes before|what number comes|count up|how many fingers|how many wheels|number is between|number goes with/.test(l))return 'Counting';
    if(/heavier|longest|holds the most|which is more|which is less/.test(l))return 'Comparing';
    if(/how many more|make 10|needs \d+/.test(l))return 'Making 10 and how many more';
    if(/does not belong/.test(l))return 'Sorting';
    if(/\+/.test(s)||/how many (total|now)|gets \d+ more|got \d+ more|in all/.test(l))return 'Adding';
    if(/ - |−|how many left|how many stay|take away|eats |ate |go home/.test(l)||/ - /.test(s))return 'Subtracting';
    return 'Math questions';
  }
  if(sub==='reading'){
    if(/noun|verb|adjective|action word|describing word/.test(l))return 'Nouns, verbs, and adjectives';
    if(/received the action|what got|what received/.test(l))return 'Who or what receives the action';
    if(/period|question mark|exclamation|comma|which mark|capital|starts correctly|word i correctly/.test(l))return 'Capitals and punctuation';
    if(/joining word|connects two/.test(l))return 'Joining words';
    if(/___/.test(s))return 'Filling in the missing word';
    if(/prefix|suffix|\bun-|\bre-|-less|-ful/.test(l))return 'Prefixes and suffixes';
    if(/syllable/.test(l))return 'Syllables';
    if(/vowel/.test(l))return 'Vowel sounds';
    if(/rhyme/.test(l))return 'Rhyming';
    if(/what letter|what sound|starts with|sound does the letter|change the \w+ in/.test(l))return 'Letters and sounds';
    if(/lesson|teaches|moral|this story|this shows/.test(l))return 'Story lessons';
    if(/where did|who |what did|when did|how did|why did|what color/.test(l))return 'Story questions';
    if(/word fits|does not belong|sight word|which word is|what animal says|illustrator|which sentence makes sense/.test(l))return 'Choosing the right word';
    return 'Reading questions';
  }
  if(sub==='science'){
    if(/reversib|melt|freeze|toast|boil|steam|burn|gets very cold|ice made/.test(l))return 'Changes you can and cannot undo';
    if(/magnet|float|material|bendy|see through|heavy or light|raincoat|pillow|feather|sponge|glass|cotton|brick|rubber|sandpaper|\bhard\b|\brough\b|\bsoft\b|\brock\b|property/.test(l))return 'Materials';
    if(/plant|seed|root|leaves|cactus|bees collect|flowers/.test(l))return 'Plants';
    if(/sound|vibrat|louder/.test(l))return 'Sound';
    if(/\blight\b|dark room|darkest|see in/.test(l))return 'Light';
    if(/sun|season|weather|cloud|rain|snow|sky|autumn|winter|moon|wind|kite/.test(l))return 'Weather, seasons, and the sky';
    if(/push|pull/.test(l))return 'Pushes and pulls';
    if(/baby|kitten|tadpole|foal|\bcalf\b|\bpup\b|caterpillar|grows up/.test(l))return 'Baby animals and growing up';
    if(/habitat|where does|where do|lives in|desert|pond|swamp|forest/.test(l))return 'Where animals and plants live';
    if(/canyon|landslide|earthquake|fossil|earth|happens quickly/.test(l))return 'How the Earth changes';
    if(/eyes|ears|nose|skin|taste|smell|breathe|gills|wings|beak|webbed|fur|\bsee\b|hear|sense|alive|living|animal|legs|stripes|fly\b|warm|chameleon|fireflies|turtle|monkey|bird|coat|\beat\b/.test(l))return 'Animals and senses';
    return 'Science questions';
  }
  if(sub==='roots'){
    if(/\b(sol|solar|luna|lunar|stella|astro|astronaut|aero|aerial)\b|\bsun\b|\bmoon\b|\bstar\b|\bair\b/.test(l))return 'Sky roots: sun, moon, stars, air';
    if(/\b(aqua|aquarium|hydro|hydrant|pyro)\b|water|fire/.test(l))return 'Water and fire roots';
    if(/\b(geo|geography|terra|terrarium|bio|zoo)\b|earth|life/.test(l))return 'Earth and life roots';
    if(/\b(ped|pedals|dent|dentist)\b|foot|tooth/.test(l))return 'Body roots';
    if(/\b(dino|saur)\b|bulbasaur/.test(l))return 'Dinosaur roots';
    if(/\b(phon|photo|tele|telescope|micro|microscope|mega)\b/.test(l))return 'Sound, light, and size roots';
    return 'Roots questions';
  }
  return 'Questions';
}
// Gentlest stems first. A numberless stem counts as gentler than any sum.
// Same topic wins over a gentler different topic. Kindergarten has no tier
// below, so the warm-up stays on tier 1 and uses this same order, skipping
// the question that just triggered it.
export function stemEase(stem){
  const nums=String(stem||'').match(/\d+/g);
  return nums?Math.max(...nums.map(Number)):0;
}
export function pickWarmup(sub,tier,topic,avoid,n){
  const bank=QB[sub]&&QB[sub][tier];
  if(!bank||!bank.length)return [];
  const rows=bank.map((q,idx)=>({idx,topic:questionTopic(sub,q[0]),ease:stemEase(q[0])})).filter(r=>r.idx!==avoid);
  rows.sort((a,b)=>{
    const at=a.topic===topic?0:1,bt=b.topic===topic?0:1;
    if(at!==bt)return at-bt;
    if(a.ease!==b.ease)return a.ease-b.ease;
    return a.idx-b.idx;
  });
  const out=[];
  for(let i=0;i<n&&rows.length;i++)out.push(rows[i%rows.length].idx);
  return out;
}

// Picture hints are derived from the stem, not stored on the question. A question
// is a 5-tuple the bank tests lock down, and the picture only restates numbers
// the stem already gives: two groups to combine, a pile with the taken-away
// ones crossed out, equal groups to count, or a ten-frame when the count is a
// teen that bridges through 10. Clocks, money, two-step stories and the other
// subjects don't parse, so they keep the text hint alone. Nothing here prints
// a digit — counting is the only way the picture reveals its number.
export const HV_ICON={
  berry:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="19" r="10" fill="#E11D48"/><ellipse cx="12" cy="15" rx="3" ry="2" fill="#FECDD3"/><path d="M16 10c1.2-4 6-5 7.2-1.2-2.4.2-4.6.8-7.2 1.2z" fill="#22C55E"/><path d="M16 10c-.4-3.2-3.2-5-5.4-3.6" fill="none" stroke="#15803D" stroke-width="1.4" stroke-linecap="round"/></svg>',
  ball:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="12" fill="#fff" stroke="#1F2937" stroke-width="1.4"/><path d="M4 16a12 12 0 0 0 24 0z" fill="#EF4444"/><path d="M4.2 16h23.6" stroke="#1F2937" stroke-width="2"/><circle cx="16" cy="16" r="3.2" fill="#fff" stroke="#1F2937" stroke-width="1.6"/></svg>',
  apple:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="19" r="10" fill="#EF4444"/><ellipse cx="12" cy="15" rx="2.6" ry="1.6" fill="#FCA5A5"/><path d="M16 9c.2-3.4 2.6-5 5-4.2" fill="none" stroke="#166534" stroke-width="1.4" stroke-linecap="round"/><path d="M16 9c2-2.4 5-2.2 6 .4-2.2-.2-4 .2-6-.4z" fill="#22C55E"/></svg>',
  cookie:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#D97706"/><circle cx="11" cy="13" r="1.7" fill="#78350F"/><circle cx="18" cy="11" r="1.4" fill="#78350F"/><circle cx="14" cy="19" r="1.6" fill="#78350F"/><circle cx="21" cy="18" r="1.3" fill="#78350F"/><circle cx="20" cy="14" r="1.1" fill="#78350F"/></svg>',
  flower:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="8" r="4" fill="#F9A8D4"/><circle cx="8.5" cy="14" r="4" fill="#F472B6"/><circle cx="23.5" cy="14" r="4" fill="#F472B6"/><circle cx="11" cy="23" r="4" fill="#F9A8D4"/><circle cx="21" cy="23" r="4" fill="#F9A8D4"/><circle cx="16" cy="16" r="3.3" fill="#FACC15"/></svg>',
  coin:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#FBBF24" stroke="#D97706" stroke-width="1.6"/><circle cx="16" cy="16" r="6.5" fill="none" stroke="#D97706" stroke-width="1.4"/></svg>',
  sticker:'<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,3 19.5,12 29,12.5 21.5,18.5 24,28 16,22.5 8,28 10.5,18.5 3,12.5 12.5,12" fill="#F59E0B" stroke="#D97706" stroke-width="1" stroke-linejoin="round"/></svg>',
  goal:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#fff" stroke="#1F2937" stroke-width="1.4"/><polygon points="16,8 19.2,14 16,16.2 12.8,14" fill="#1F2937"/><polygon points="16,16.2 19.2,14 22,18.5 16,20" fill="#1F2937"/><polygon points="16,16.2 12.8,14 10,18.5 16,20" fill="#1F2937"/></svg>',
  egg:'<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="16" cy="18" rx="8" ry="11" fill="#FEF3C7" stroke="#D6D3D1" stroke-width="1.4"/></svg>',
  mon:'<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="11" fill="#FACC15" stroke="#CA8A04" stroke-width="1.3"/><circle cx="12" cy="15" r="1.6" fill="#1F2937"/><circle cx="20" cy="15" r="1.6" fill="#1F2937"/><path d="M12 20q4 3.2 8 0" fill="none" stroke="#1F2937" stroke-width="1.4" stroke-linecap="round"/></svg>',
  lap:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="8" y="5" width="2.2" height="22" rx="1" fill="#1F2937"/><polygon points="10.2,6 24,11 10.2,16" fill="#EF4444"/></svg>',
  step:'<svg viewBox="0 0 32 32" aria-hidden="true"><ellipse cx="17" cy="21" rx="8" ry="5.5" fill="#92400E"/><circle cx="10" cy="13" r="2.2" fill="#92400E"/><circle cx="15" cy="10" r="2.2" fill="#92400E"/><circle cx="20" cy="11" r="2" fill="#92400E"/></svg>',
  mile:'<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="15" y="8" width="2.4" height="20" rx="1" fill="#92400E"/><rect x="17.4" y="9" width="11" height="6" rx="1.2" fill="#F97316"/><rect x="4" y="16" width="11" height="6" rx="1.2" fill="#FDBA74"/></svg>',
  point:'<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="16,4 18.8,12 27,12.2 20.4,17.2 22.6,25 16,20.4 9.4,25 11.6,17.2 5,12.2 13.2,12" fill="#FBBF24" stroke="#D97706" stroke-width="1" stroke-linejoin="round"/></svg>',
};
export function itemFor(stem){
  const s=stem.toLowerCase();
  if(s.includes('poke ball'))return 'ball';
  if(s.includes('berr'))return 'berry';
  if(s.includes('apple'))return 'apple';
  if(s.includes('cookie'))return 'cookie';
  if(s.includes('flower'))return 'flower';
  if(s.includes('coin'))return 'coin';
  if(s.includes('sticker'))return 'sticker';
  if(s.includes('goal'))return 'goal';
  if(/\beggs?\b/.test(s))return 'egg';
  if(s.includes('pokemon'))return 'mon';
  if(/\blaps?\b/.test(s))return 'lap';
  if(/\bmiles?\b/.test(s))return 'mile';
  if(/\bsteps?\b/.test(s))return 'step';
  if(/\bpoints?\b/.test(s))return 'point';
  return 'berry';
}
export function hvMark(item,gone,cls){
  return `<span class="hv-mark${cls?' '+cls:''}${gone?' gone':''}">${HV_ICON[item]||HV_ICON.berry}</span>`;
}
export function hvDots(n,item,goneAfter){
  let h='';
  for(let i=0;i<n;i++)h+=hvMark(item,goneAfter!=null&&i>=goneAfter);
  return h;
}
export function hvGroup(n,item,cls){
  if(n<=0)return `<div class="hv-group hv-empty${cls?' '+cls:''}"></div>`;
  return `<div class="hv-group${cls?' '+cls:''}">${hvDots(n,item)}</div>`;
}
export function hvFullFrame(item,gone){
  gone=gone||0;
  let cells='';
  for(let c=0;c<10;c++)cells+=hvMark(item,c>=10-gone,'tf-cell');
  return `<div class="ten-frame${gone?' hv-break':''}">${cells}</div>`;
}
export function itemName(item){
  return {berry:'berries',ball:'Poké Balls',apple:'apples',cookie:'cookies',flower:'flowers',coin:'coins',sticker:'stickers',goal:'goals',egg:'eggs',mon:'Pokémon',lap:'laps',step:'steps',point:'points',mile:'miles'}[item]||'berries';
}
export function hvPartialFrame(item,filled){
  let cells='';
  // Lined trays, not the dashed holes a missing-number hint tells him to count.
  for(let c=0;c<10;c++)cells+=c<filled?hvMark(item,false,'tf-cell'):'<span class="tf-cell slot"></span>';
  return `<div class="ten-frame">${cells}</div>`;
}
export function hvQty(n,item){
  if(n<=10)return hvGroup(n,item);
  const tens=Math.floor(n/10),ones=n%10;
  let frames='';
  for(let i=0;i<tens;i++)frames+=hvFullFrame(item,0);
  const loose=ones?`<div class="hv-ones">${hvDots(ones,item)}</div>`:'';
  return `<div class="hv-ten">${frames}${loose}</div>`;
}
export function hvCap(text){return `<div class="hv-cap">${text}</div>`;}
export function renderAddObjects(a,b,item){
  return `<div class="hv-eq">${hvGroup(a,item)}<span class="hv-op">+</span>${hvGroup(b,item)}</div>${hvCap('Count every one.')}`;
}
export function renderAddTen(a,b,item){
  if(a>=10&&b>=10){
    return `<div class="hv-eq">${hvFullFrame(item,0)}<span class="hv-op">+</span>${hvFullFrame(item,0)}</div>${hvCap('Count every one.')}`;
  }
  if(a>=10||b>=10){
    const teen=Math.max(a,b),other=Math.min(a,b);
    const ones=teen%10,tens=Math.floor(teen/10);
    let frames='';
    for(let i=0;i<tens;i++)frames+=hvFullFrame(item,0);
    const loose=ones?`<div class="hv-ones">${hvDots(ones,item)}</div>`:'';
    return `<div class="hv-eq"><div class="hv-ten">${frames}${loose}</div><span class="hv-op">+</span>${hvGroup(other,item)}</div>${hvCap('Count every one.')}`;
  }
  const start=Math.max(a,b),add=Math.min(a,b);
  const bridge=Math.min(10-start,add),extra=add-bridge;
  const split=`<div class="hv-split">${hvGroup(bridge,item,'hv-bridge')}${extra?hvGroup(extra,item,'hv-extra'):''}</div>`;
  const name=itemName(item);
  return `<div class="hv-eq">${hvPartialFrame(item,start)}<span class="hv-op">+</span>${split}</div>${hvCap('Count the '+name+'. The lined boxes are spaces those '+name+' fill.')}`;
}
export function renderSubObjects(a,b,item){
  if(b===0)return `<div class="hv-group">${hvDots(a,item)}</div>${hvCap('Nothing was taken away. Count them all.')}`;
  return `<div class="hv-group">${hvDots(a,item,a-b)}</div>${hvCap('Skip the crossed-out ones.')}`;
}
export function renderSubTen(a,b,item){
  const tens=Math.floor(a/10),ones=a%10;
  let take=b;
  const onesGone=Math.min(ones,take);
  take-=onesGone;
  // Spend the rest from the last ten backward. Stopping at one frame leaves
  // 20 - 12 looking like 10 bright berries.
  const gone=new Array(tens).fill(0);
  for(let t=tens-1;t>=0&&take>0;t--){
    const n=Math.min(10,take);
    gone[t]=n;
    take-=n;
  }
  let frames='';
  for(let t=0;t<tens;t++)frames+=hvFullFrame(item,gone[t]);
  const loose=ones?`<div class="hv-ones">${hvDots(ones,item,ones-onesGone)}</div>`:'';
  return `<div class="hv-ten">${frames}${loose}</div>${hvCap('Skip the crossed-out ones.')}`;
}
export function renderGroups(groups,each,item,cap,markOne){
  let h='<div class="hv-groups">';
  for(let g=0;g<groups;g++)h+=`<div class="hv-group${markOne&&g===0?' hv-count':''}" data-group>${hvDots(each,item)}</div>`;
  return h+`</div>${hvCap(cap)}`;
}
export function renderCmp(a,b,item){
  return `<div class="hv-eq"><div class="hv-side">${hvQty(a,item)}</div><span class="hv-op">or</span><div class="hv-side">${hvQty(b,item)}</div></div>${hvCap('Count each side.')}`;
}
export function renderMissing(have,item){
  let cells='';
  for(let i=0;i<10;i++)cells+=i<have?hvMark(item,false,'tf-cell'):'<span class="tf-cell empty"></span>';
  return `<div class="ten-frame">${cells}</div>${hvCap('Count the empty spots.')}`;
}
// Pulls a single operation out of a stem. Two-step stories (three or more
// numbers, unless they are three equal adds like 2 + 2 + 2) are left alone:
// picturing only the first step would count to the wrong number.
export function parseMathVisual(stem){
  const s=stem.replace(/\{P\}/g,'P').replace(/\s+/g,' ').trim();
  const nums=[...s.matchAll(/\d+/g)].map(m=>+m[0]);
  let m;
  if(nums.length>=3){
    m=s.match(/(\d+) \+ (\d+) \+ (\d+)/);
    if(m&&nums.length===3&&m[1]===m[2]&&m[2]===m[3])return {op:'mul',a:3,b:+m[1]};
    return null;
  }
  if((m=s.match(/^What is (\d+) \+ (\d+)\?$/)))return {op:'add',a:+m[1],b:+m[2]};
  if((m=s.match(/^What is (\d+) - (\d+)\?$/)))return {op:'sub',a:+m[1],b:+m[2]};
  if((m=s.match(/^What is (\d+) x (\d+)\?$/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/^What is (\d+) divided by (\d+)\?$/)))return {op:'div',a:+m[1],b:+m[2]};
  if((m=s.match(/^What is HALF of (\d+)\?$/)))return {op:'div',a:+m[1],b:2};
  if((m=s.match(/Which is (?:MORE|LESS)\s+[—–-]\s+(\d+) or (\d+)/i)))return {op:'cmp',a:+m[1],b:+m[2]};
  if((m=s.match(/needs (\d+) \w+ but only has (\d+)/)))return {op:'missing',have:+m[2],total:+m[1]};
  if((m=s.match(/goes with (\d+) to make (\d+)/)))return {op:'missing',have:+m[1],total:+m[2]};
  if((m=s.match(/(\d+) \+ (\d+)/)))return {op:'add',a:+m[1],b:+m[2]};
  // "Start at 16 and count up 2" is counting on, two steps. Drawing all 18
  // icons teaches a different move, so the text hint stands alone.
  if((m=s.match(/(\d+) groups of (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) bags with (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) bags of (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) rows of (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) boxes with (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) nests with (\d+)/)))return {op:'mul',a:+m[1],b:+m[2]};
  if((m=s.match(/eats (\d+) \w+ a day\. How many in (\d+) days/)))return {op:'mul',a:+m[2],b:+m[1]};
  if((m=s.match(/(\d+) miles a day for (\d+) days/)))return {op:'mul',a:+m[2],b:+m[1]};
  if((m=s.match(/splits (\d+) .+ into (\d+) equal/)))return {op:'div',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) Poke Balls go into (\d+) equal/)))return {op:'div',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) \w+ into (\d+) equal/)))return {op:'div',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) berries and (\d+) friends/)))return {op:'div',a:+m[1],b:+m[2]};
  if((m=s.match(/(\d+) friends share (\d+) berries/)))return {op:'div',a:+m[2],b:+m[1]};
  if((m=s.match(/team of (\d+) shares (\d+)/)))return {op:'div',a:+m[2],b:+m[1]};
  if(nums.length!==2)return null;
  if(/^(Count by|What number comes|Which number is|How many)/i.test(s))return null;
  if(/\b(MORE|LESS) than\b/i.test(s))return null;
  if(/\b(cents?|dollar|quarter|dime|nickel|hour|minute|clock|slices?|pieces?|fraction|pizza|cake|sandwich|digit)\b/i.test(s))return null;
  const sub=/\b(left|ate|eats|eat|uses|used|gives|gave|away|home)\b/i.test(s);
  const add=/\b(more|total|finds|find|gets|got|catches|caught)\b/i.test(s);
  if(sub&&!add)return {op:'sub',a:nums[0],b:nums[1]};
  if(add&&!sub)return {op:'add',a:nums[0],b:nums[1]};
  return null;
}
export function visualFits(p){
  switch(p.op){
    case 'add':return p.a>=0&&p.b>=0&&p.a<=20&&p.b<=20&&p.a+p.b<=20&&p.a+p.b>0;
    case 'sub':return p.b>=0&&p.b<=p.a&&p.a<=20;
    case 'mul':return p.a>=1&&p.b>=1&&p.a<=10&&p.b<=10&&p.a*p.b<=20;
    case 'div':return p.b>=1&&p.a>=p.b&&p.a<=20&&p.a%p.b===0;
    case 'cmp':return p.a>=0&&p.b>=0&&p.a<=20&&p.b<=20;
    case 'missing':return p.total===10&&p.have>=0&&p.have<=10;
    default:return false;
  }
}
export function mathVisualSpec(q){
  if(!q||q.subject!=='math'||!q.tmpl||!q.tmpl.raw)return null;
  const parsed=parseMathVisual(q.tmpl.raw[0]);
  if(!parsed||!visualFits(parsed))return null;
  parsed.item=itemFor(q.tmpl.raw[0]);
  return parsed;
}
export function renderMathVisual(spec){
  const item=spec.item;
  if(spec.op==='add'){
    // A zero addend used to draw an empty dashed box beside the pile.
    if(spec.a===0||spec.b===0)return `${hvQty(spec.a+spec.b,item)}${hvCap('Zero more. Count this pile.')}`;
    return (spec.a+spec.b<=10?renderAddObjects:renderAddTen)(spec.a,spec.b,item);
  }
  if(spec.op==='sub')return (spec.a<=10?renderSubObjects:renderSubTen)(spec.a,spec.b,item);
  if(spec.op==='mul')return renderGroups(spec.a,spec.b,item,'Count every one.');
  if(spec.op==='div')return renderGroups(spec.b,spec.a/spec.b,item,'Count the outlined group.',true);
  if(spec.op==='cmp')return renderCmp(spec.a,spec.b,item);
  if(spec.op==='missing')return renderMissing(spec.have,item);
  return '';
}
export function visualHintHTML(q){
  const spec=mathVisualSpec(q);
  if(!spec)return '';
  const body=renderMathVisual(spec);
  if(!body)return '';
  return `<div class="hint-visual" data-kind="${spec.op}" data-item="${spec.item}">${body}</div>`;
}
export function isTypedQuestion(q){
  if(!q||q.subject!=='math'||!q.tmpl||!(q.tmpl.lv>=TYPED_MIN_LEVEL))return false;
  if(!q.answers||!q.answers.every(a=>/^\d+$/.test(a)))return false;
  if(/^Which number is\b/i.test(q.tmpl.raw[0]))return false;
  return true;
}
