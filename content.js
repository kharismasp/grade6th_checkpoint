const choice = (prompt, options, correct) => ({prompt, options, correct});
const number = (prompt, value, unit = '') => ({prompt, value, unit});

export const stations = [
  {id:'numbers', icon:'hash', title:'Number Sense', topic:'Place value, rounding & divisibility', time:7, tone:'cyan', questions:[
    {title:'Crack the two-digit gap', stem:'The two blank digits in <strong>5□,7△0</strong> make a number that rounds to <strong>54,000</strong> to the nearest thousand. The number is also divisible by <strong>9</strong>.', parts:[
      number('What is the full five-digit code?',53730)
    ], hints:['A number that rounds to 54,000 is between 53,500 and 54,499 inclusive. Test the thousands digit first.','With 3 in the thousands place, the known digits add to 15. What digit brings the sum to a multiple of 9?'], solution:'The fixed 7 in the hundreds place means 54,7△0 is already too large, and 52,7△0 is too small. So □ = 3. Now 5 + 3 + 7 + △ + 0 = 15 + △. The only multiple of 9 this can reach is 18, so △ = 3. The code is 53,730.'},
    {title:'Closest to 4,000', stem:'Use the digits <strong>1, 3, 5 and 7</strong> exactly once. Make a four-digit multiple of <strong>5</strong> that is as close as possible to <strong>4,000</strong>.', parts:[
      number('What number should you build?',3715)
    ], hints:['A multiple of 5 made from these digits must end in 5.','Find the biggest eligible number below 4,000 and the smallest one above it. Compare their distances.'], solution:'The last digit is 5. The largest option below 4,000 is 3,715 (285 away). Above 4,000 the thousands digit has to be 7, so the smallest option is 7,135 (3,135 away). Choose 3,715.'}
  ]},
  {id:'proportions', icon:'percent', title:'FDP & Ratio', topic:'Fractions, decimals & percentages', time:8, tone:'gold', questions:[
    {title:'The refill changes the mix', stem:'A <strong>750 mL</strong> jug contains juice and water in the ratio <strong>2 : 3</strong>. You pour out <strong>150 mL of the well-mixed drink</strong> and refill it with <strong>150 mL of pure water</strong>.', parts:[
      number('What percentage of the final drink is juice?',32,'%'),
      choice('Which decimal gives the same fraction of the final drink?', ['0.032','0.32','3.2'],1)
    ], hints:['The portion poured out has the same juice fraction as the original mixture.','Two-fifths of 750 mL was juice. You lose two-fifths of 150 mL and add no more juice.'], solution:'The jug starts with 300 mL of juice. Pouring out 150 mL removes 60 mL of juice, leaving 240 mL. The final total is back to 750 mL. The juice fraction is 240/750 = 8/25 = 0.32 = 32%.'},
    {title:'The deal that comes back up', stem:'A guidebook costs <strong>20% less</strong> than its original price. The shop then raises that reduced price by <strong>25%</strong>.', parts:[
       choice('How does the final price compare with the original?', ['It is 5% lower.','It is back to the original price.','It is 5% higher.'],1),
       choice('Which calculation explains the result?', ['0.80 × 1.25 = 1','1 − 0.20 + 0.25 = 1.05','0.80 × 0.25 = 0.20'],0)
    ], hints:['Give the original price an easy value, such as $100.','The 25% increase is calculated from the reduced price.'], solution:'A $100 guidebook becomes $80. A quarter of $80 is $20, so the price returns to $100. In general, multiplying by 0.80 and then 1.25 gives a multiplier of 1.'}
  ]},
  {id:'factors', icon:'layers', title:'Factors & Multiples', topic:'HCF / GCF (FPB) and LCM (KPK)', time:7, tone:'lavender', questions:[
    {title:'Get the launch ready', stem:'Two short checks before the harbour opens.', parts:[
      number('Use all 36 pencils and 60 stickers to make identical kits. The shelf holds at most 10 kits. What is the greatest number of kits you can make?',6),
      number('A red light first flashes at 8:00 and repeats every 8 min. A blue light first flashes at 8:04 and repeats every 12 min. How many minutes after 8:00 do they first flash together?',16,'min')
    ], hints:['Kit counts must divide both quantities. Light times come from each light’s own starting time.','The HCF is 12, but the shelf holds fewer. For the lights, list red at 0, 8, 16, … and blue at 4, 16, … minutes past 8.'], solution:'The common divisors of 36 and 60 are 1, 2, 3, 4, 6 and 12. The largest that fits is 6. The first shared flash is at 8:16. If you continued, coincidences would be 24 minutes apart because LCM(8, 12) = 24.'},
    {title:'Count the busy minutes', stem:'Two shuttles first leave together at <strong>9:00</strong>. One runs every <strong>8 minutes</strong>, and the other every <strong>12 minutes</strong>.', parts:[
      number('From 9:01 to 10:00 inclusive, how many distinct minutes have at least one departure?',10)
    ], hints:['Count each shuttle’s departures after 9:00, then look for times counted twice.','Both leave at 24 and 48 minutes after 9:00. Is there another shared time by 10:00?'], solution:'The 8-minute shuttle has 7 departures through 9:56. The 12-minute shuttle has 5 through 10:00. The 9:24 and 9:48 departures are counted twice, so the number of distinct departure times is 7 + 5 − 2 = 10.'}
  ]},
  {id:'plane', icon:'shape', title:'2D Geometry', topic:'Perimeter, area & circles', time:9, tone:'coral', questions:[
    {title:'Will the rope reach?', stem:'A semicircle is attached along an <strong>8 m side</strong> of a <strong>12 m × 8 m</strong> rectangular dock. Use <strong>π = 3.14</strong>.', visual:'dock', parts:[
      number('What is the total area of the dock?',121.12,'m²'),
      choice('A 44 m rope goes around the outer edge. Which claim is true?', ['There is 0.56 m left over.','The rope is 0.56 m too short.','The rope is 8.56 m too short.'],1)
    ], hints:['The straight join is the diameter of the semicircle. Identify which edges are still on the outside.','The outer edge includes two 12 m sides, one 8 m side and half the circumference of a circle with diameter 8 m.'], solution:'The area is 12 × 8 + 3.14 × 4² ÷ 2 = 121.12 m². The perimeter is 12 + 12 + 8 + 3.14 × 8 ÷ 2 = 44.56 m. The rope is 0.56 m too short. The 8 m join is inside the shape.'},
    {title:'Same cut, different fence', stem:'A <strong>10 m × 7 m</strong> garden loses a <strong>4 m × 3 m</strong> rectangle. Plan A cuts it from a corner. Plan B cuts a rectangular notch <strong>4 m wide and 3 m deep</strong> from the middle of the top edge.', parts:[
      choice('Which plan needs more fencing around the new outline?', ['Plan A, by 6 m','Plan B, by 6 m','They need the same amount.'],1),
      number('What area remains in either plan?',58,'m²')
    ], hints:['Both plans remove the same area. Trace what disappears from the original edge and what gets added.','At the corner, the missing edges are replaced by equal lengths. At the notch, its 4 m bottom replaces the old 4 m edge and leaves two extra 3 m sides.'], solution:'Both areas are 70 − 12 = 58 m². Plan A preserves the original 34 m perimeter because the replacement edges match the removed edges. Plan B adds 3 + 3 = 6 m for 40 m of fence.'}
  ]},
  {id:'solids', icon:'cube', title:'3D Geometry', topic:'Volume, surface area & joined solids', time:10, tone:'mint', questions:[
    {title:'Which stack saves paint?', stem:'Two <strong>2 cm cubes</strong> sit entirely on a <strong>5 cm × 4 cm × 2 cm</strong> cuboid. In Plan A the cubes are apart. In Plan B they touch along one entire face. Paint all exposed surfaces, including underneath.', visual:'paint', parts:[
      number('What is the combined volume in either plan?',56,'cm³'),
      number('How many fewer square centimetres does Plan B need to paint?',8,'cm²')
    ], hints:['Both plans use the same blocks. The difference in paint comes only from the faces that meet when the cubes touch.','Each 2 cm cube has a 4 cm² face at the new join. How many faces disappear from view?'], solution:'Both volumes are 5 × 4 × 2 + 2 × 2³ = 56 cm³. The contact with the cuboid is the same in both plans. When the cubes touch each other, two more 2 × 2 faces disappear, saving 8 cm². The exposed areas are 108 cm² for A and 100 cm² for B.'},
    {title:'Same capacity, less cardboard', stem:'A closed cuboid box holds <strong>48 cm³</strong>. Choose among these three designs.', parts:[
      choice('Which design uses the least cardboard?', ['8 × 3 × 2 cm','6 × 4 × 2 cm','4 × 4 × 3 cm'],2),
      number('How many square centimetres of cardboard does it use?',80,'cm²')
    ], hints:['All three volumes are 48. Compare the areas of the paired outside faces.','For each box, add length × width, length × height and width × height, then double.'], solution:'The totals are 2 × (24 + 16 + 6) = 92, 2 × (24 + 12 + 8) = 88, and 2 × (16 + 12 + 12) = 80 cm². The 4 × 4 × 3 cm box uses the least cardboard.'}
  ]},
  {id:'data', icon:'bars', title:'Data Detectives', topic:'Mode, median & mean', time:7, tone:'cyan', questions:[
    {title:'Repair the missing scores', stem:'Six scores are already in order. Their <strong>mean is 8</strong> and the <strong>only mode is 6</strong>.', values:[3,6,'a','b',11,14], valueLabel:'Sorted scores: three, six, a, b, eleven, fourteen', parts:[
      number('What is the missing score a?',6),
      number('What is the missing score b?',8),
      number('What is the median of the six scores?',7)
    ], hints:['The mean gives you the total. The mode tells you which score must repeat.','The four visible scores total 34, so a + b = 14. Use the fact that a comes before b in the sorted list.'], solution:'The total is 6 × 8 = 48. The known scores add to 34, so a + b = 14. The only mode is 6, so a = 6 and b = 8. The middle pair is 6 and 8, giving a median of 7.'},
    {title:'A misleading headline', stem:'Four groups collected <strong>4, 7, 7 and 18</strong> shells. The 18 is corrected to 10. A headline says, “The typical group collected fewer shells after the correction.”', parts:[
      choice('Which statistic supports the claim that the value went down?', ['Only the mode','Only the mean','Both the median and the mean'],1),
      number('How many shells does that statistic decrease by?',2)
    ], hints:['Check all three measures before and after the correction.','The middle pair and most frequent number stay the same. The total drops by 8 across four groups.'], solution:'The mean falls from 36 ÷ 4 = 9 to 28 ÷ 4 = 7, a drop of 2. The median and mode both stay at 7. The headline depends on which measure represents “typical”.'}
  ]},
  {id:'algebra', icon:'x', title:'Basic Algebra', topic:'Expressions & equations', time:7, tone:'lavender', questions:[
    {title:'Find the switching point', stem:'A harbour tour sells passes. Pass A charges <strong>$6 plus $4 per trip</strong>. Pass B charges <strong>$24 plus $2 per trip</strong>. Let <em>t</em> be the number of trips.', parts:[
      choice('Which equation finds when the passes cost the same?', ['6t + 4 = 24t + 2','4t + 6 = 2t + 24','4(t + 6) = 2(t + 24)'],1),
      number('What is the smallest whole number of trips for which Pass B is cheaper?',10)
    ], hints:['Each pass has a fixed part and a part that changes with the number of trips.','Find the break-even point first. Then check what happens for one more trip.'], solution:'Compare 4t + 6 and 2t + 24. When they are equal, 2t = 18, so t = 9. At 10 trips, Pass A costs $46 and Pass B costs $44. For fewer than 9 trips, A is cheaper, so 10 is the first win for B.'},
    {title:'The two machines disagree', stem:'Machine A adds <strong>4</strong> to its input and then triples the result. Machine B multiplies the input by <strong>4</strong> and then adds <strong>6</strong>.', parts:[
      number('Which whole-number input gives the same output in both machines?',6),
      choice('For an input one larger, which machine has the larger output?', ['Machine A, by 1','Machine B, by 1','They still match.'],1)
    ], hints:['Machine A has to keep the addition inside parentheses.', 'Use 3(x + 4) = 4x + 6. For the next input, one output goes up by 3 and the other by 4.'], solution:'The equation gives 3x + 12 = 4x + 6, so x = 6 and both outputs are 30. At x = 7, A gives 33 and B gives 34. B is larger by 1.'},
    {title:'Three trays, one unknown', stem:'Three trays each hold <strong>one pouch and two loose counters</strong>. Every pouch holds <em>x</em> counters. There are <strong>four more counters beside the trays</strong>, giving 25 counters altogether.', parts:[
      choice('Which equation matches the story?', ['3x + 2 + 4 = 25','3(x + 2) + 4 = 25','3(x + 2 + 4) = 25'],1),
      number('How many counters are in one pouch?',5)
    ], hints:['Start with one tray. Its pouch contributes x counters, and its loose counters contribute 2. Which group appears three times?', 'Take away the 4 counters beside the trays. Share the remaining 21 equally across the 3 trays. What is left in one pouch after you remove that tray’s two loose counters?'], solution:'One tray holds x + 2. All three hold 3(x + 2), and the four beside them give 3(x + 2) + 4 = 25. Subtract 4 and divide by 3 to get x + 2 = 7. Subtract 2, so x = 5. Check: 3 × (5 + 2) + 4 = 25.'}
  ]}
];

export const extras = [
  {title:'Number vault', topic:'Number theory', stem:'Find the smallest whole number greater than 30 that leaves a remainder of <strong>2 when divided by 5</strong> and a remainder of <strong>1 when divided by 3</strong>.', parts:[number('What is the number?',37)], hints:['Start by listing numbers greater than 30 that end in 2 or 7.','Test 32 and 37 by dividing each by 3.'], solution:'The first candidates are 32 and 37. Since 32 = 3 × 10 + 2, it fails. Since 37 = 3 × 12 + 1, it works.'},
  {title:'The two discounts', topic:'FDP', stem:'A $40 bag is discounted by <strong>25%</strong>. The sale price is then discounted by another <strong>10%</strong>.', parts:[number('What is the final price?',27,'dollars'),number('What is the total discount as a percentage of $40?',32.5,'%')], hints:['Work out the first sale price. Apply the second discount to that new price.','The total saving is $40 minus the final price. Compare this saving to $40.'], solution:'The first discount is $10, leaving $30. The second discount is 10% of $30, or $3. The final price is $27 and the total discount is 13 ÷ 40 × 100% = 32.5%.'},
  {title:'Trade the counters', topic:'Ratio', stem:'The ratio of red to blue counters is <strong>3 : 2</strong>. There are <strong>35</strong> in total. Four red counters are recoloured blue.', parts:[choice('What is the new red-to-blue ratio?', ['3 : 2','17 : 18','21 : 18','18 : 17'],1)], hints:['Find the starting counts from the 5 equal parts.','Four move from the red group to the blue group. The total stays 35.'], solution:'One part is 35 ÷ 5 = 7. Start with 21 red and 14 blue. After recolouring, there are 17 red and 18 blue, giving 17 : 18.'},
  {title:'Only one ferry', topic:'KPK / LCM', stem:'From 9:00, Ferry A leaves every <strong>10 minutes</strong> and Ferry B leaves every <strong>15 minutes</strong>. Both leave at 9:00.', parts:[number('From 9:01 through 10:00 inclusive, at how many departure times does exactly one ferry leave?',6)], hints:['List the minutes after 9:00 for both ferries.','Remove every time that appears in both lists, including the 60-minute mark.'], solution:'Only A leaves at 10, 20, 40 and 50 minutes past 9. Only B leaves at 15 and 45 minutes past 9. Both leave at 30 and 60 minutes, so there are 6 qualifying times.'},
  {title:'Pave around the pond', topic:'2D geometry', stem:'A circular pond of <strong>diameter 8 m</strong> sits inside a <strong>10 m × 10 m</strong> square courtyard. Use <strong>π = 3.14</strong>.', parts:[number('How much courtyard area is outside the pond?',49.76,'m²')], hints:['Find the radius before calculating the pond’s area.','Subtract the circle’s area from the full square’s area.'], solution:'The radius is 4 m, so the pond occupies 3.14 × 16 = 50.24 m². The remaining area is 100 − 50.24 = 49.76 m².'},
  {title:'Cut one corner cube', topic:'3D geometry', stem:'A <strong>4 cm cube</strong> is made of <strong>1 cm cubes</strong>. Remove one small cube from a corner.', parts:[number('What is the new volume?',63,'cm³'),number('What is the new surface area?',96,'cm²')], hints:['One small cube takes away 1 cm³. Count the faces you lose and the newly exposed faces.','The corner piece had three exposed faces. Removing it reveals three faces on its neighbours.'], solution:'The new volume is 4³ − 1 = 63 cm³. Three 1 cm² faces disappear and three new ones appear, so the surface area stays at 6 × 4² = 96 cm².'},
  {title:'Swap a score', topic:'Mean & median', stem:'The sorted scores are <strong>3, 6, 8, 11, 12</strong>. The lowest score, 3, is replaced by a new score. The mean rises by 2.', parts:[number('What is the new score?',13),number('What is the new median?',11)], hints:['An extra 2 per score changes the total by 5 × 2.','After replacing 3, sort the five scores again.'], solution:'The total rises by 10, so the replacement score is 3 + 10 = 13. In the new list 6, 8, 11, 12, 13, the middle value is 11.'},
  {title:'Beat the ticket price', topic:'Algebra', stem:'Option A costs <strong>$5 upfront plus $2 per ride</strong>. Option B costs <strong>$3 per ride</strong>.', parts:[number('At how many rides do the two options cost the same?',5),number('What is the smallest number of rides for which A is cheaper?',6)], hints:['Let r be the number of rides. Write the cost of each option.','Solve 5 + 2r = 3r, then compare the next whole number of rides.'], solution:'At 5 rides, both cost $15. At 6 rides, A costs $17 and B costs $18. Each extra ride makes B $1 more expensive relative to A, so 6 is the smallest number.'}
];

for (const station of stations) station.questions.forEach((q,i) => {q.id = station.id + '-reason-' + (i+1);});
extras.forEach((q,i) => {q.id = 'extra-' + (i+1);});
