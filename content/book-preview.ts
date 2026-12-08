import type { PreviewPage } from "@/components/book/BookReader";

/** Authorized public sample: Mission 1 opener and Activity 01 (pages 7–9). No answer pages. */
export const PREVIEW_PAGES: PreviewPage[] = [
  {
    src: "/book-preview/page-007.png",
    page: 7,
    title: "Mission 1: Robot Rescue — Algorithms and sequencing",
    text: [
      "Last night a wild thunderstorm rolled over Code Quest Lab. Crash! The power went out, and every machine went dark. Only one robot is still awake: Byte.",
      "Byte has just enough power to roll a few squares, and the charging battery is all the way across the room. Byte can roll, turn, and lift. But Byte can't decide what to do alone. A robot needs instructions, and that's where you come in, Junior Code Explorer!",
      "In this mission, you will: write step-by-step instructions called algorithms; put steps in an order that works; guide a robot with arrows and grid coordinates; turn messages into secret codes and back; design, test, and fix your own robot route.",
      "New words. Algorithm: a list of steps, in order, that gets a job done. Sequence: the order the steps go in. Program: an algorithm written so a robot or computer can follow it. Coordinate: a letter and number that name one square on a grid, like B3.",
      "Mission tracker: 01 Guide Byte to the Battery (page 8); 02 Arrange the Robot's Instructions (page 10); 03 Code the Treasure Hunt (page 11); 04 The Sandwich Algorithm (page 13); 05 Decode the Secret Message (page 14); 06 Design Your Own Robot Route (page 16). Finish all six activities to restore power cell 1.",
    ],
  },
  {
    src: "/book-preview/page-008.png",
    page: 8,
    title: "Activity 01: Guide Byte to the Battery",
    text: [
      "Goal: Write a step-by-step program that moves a robot across a grid. Level: Beginner. Time: 10–15 minutes. You need: pencil, eraser.",
      "Meet the concept: An algorithm is a list of steps that gets a job done. When we write an algorithm in a way a robot can follow, we call it a program. Byte understands four arrow commands: move up, move down, move left, move right. Each arrow moves Byte exactly one square.",
      "Byte's mission: My battery is almost empty! The charging battery is across the lab floor. Please keep me out of the oil puddles. My wheels will slip!",
      "Example: on a 3 by 3 grid, the program right, right, up, up moves Byte 2 squares right, then 2 squares up, and Byte reaches the battery. Byte can't move diagonally.",
      "Your challenge: 1. Turn the page. Find Byte (bottom left) and the battery (top right). 2. Trace a path with your finger. Byte can't go into a puddle or off the grid. 3. Write your program in the boxes, one arrow in each box. 4. Test it: put your pencil on Byte and follow your arrows exactly. Did Byte reach the battery? If not, find the wrong step and fix it.",
      "Need a hint? (printed upside down) Look at the squares right next to the battery. Which ones are free? Then work backward toward Byte, one square at a time.",
    ],
  },
  {
    src: "/book-preview/page-009.png",
    page: 9,
    title: "Activity 01 continued: The Lab Floor",
    text: [
      "The lab floor is a 7 by 7 grid. Columns are A to G from left to right; rows are 1 to 7 from bottom to top. Byte starts at A1. The battery is at G7. The gear for Level up is at F5.",
      "Oil puddles (no entry) are at A7, B3, C2, C5, C6, C7, D1, D2, E1, E4, E5, F2 and G2.",
      "My program: 16 numbered boxes for arrows, and a space to write the number of moves.",
      "Level up! Byte also needs the gear for repairs. Plan a route that picks up the gear on the way to the battery. What is the fewest moves it takes?",
      "Think about it: Compare your program with a friend's or a grown-up's. Can two different programs both be correct?",
      "What you learned: An algorithm is a list of steps in order. A program is an algorithm a machine can follow. Often there is more than one correct program!",
    ],
  },
];
