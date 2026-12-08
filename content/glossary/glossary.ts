export interface Term {
  term: string;
  meaning: string;
  example: string;
  mission: number;
}

export const GLOSSARY: Term[] = [
  { term: "Algorithm", meaning: "A list of steps, in order, that gets a job done.", example: "A recipe for a sandwich is an algorithm.", mission: 1 },
  { term: "Sequence", meaning: "The order that steps happen in.", example: "Dig the hole before you drop in the seed.", mission: 1 },
  { term: "Program", meaning: "An algorithm written so a robot or computer can follow it.", example: "→ → ↑ ↑ is a program for Byte.", mission: 1 },
  { term: "Coordinate", meaning: "A letter and number that name one square on a grid.", example: "B3 means column B, row 3.", mission: 1 },
  { term: "Encode", meaning: "Change a message into a code.", example: "Turning letters into arrows.", mission: 1 },
  { term: "Loop", meaning: "Repeats a group of commands a set number of times.", example: "REPEAT 3 [move right]", mission: 2 },
  { term: "Condition", meaning: "A question with a true or false answer.", example: "Is the path to the right clear?", mission: 2 },
  { term: "IF-THEN-ELSE", meaning: "Lets a program choose what to do based on a condition.", example: "IF clear THEN move ELSE turn.", mission: 2 },
  { term: "Bug", meaning: "A mistake in a program.", example: "One arrow pointing the wrong way.", mission: 2 },
  { term: "Debug", meaning: "Find and fix a bug.", example: "Run step by step until you see where it goes wrong.", mission: 2 },
  { term: "Trace", meaning: "Record what a program does after every step.", example: "0, 2, 4, 6, 5", mission: 2 },
  { term: "Pattern", meaning: "Something that repeats or changes in a regular way.", example: "2, 5, 8, 11 (add 3)", mission: 3 },
  { term: "Data", meaning: "Recorded observations or facts.", example: "How many deliveries each day.", mission: 3 },
  { term: "Feature", meaning: "A property we can observe and use to sort.", example: "Shape, colour, size.", mission: 3 },
  { term: "Pixel", meaning: "One tiny square in a digital picture.", example: "1 = shaded, 0 = white.", mission: 3 },
  { term: "Missing data", meaning: "Observations we don't have. Missing is not the same as zero.", example: "A smudged reading in a log.", mission: 3 },
  { term: "Prediction", meaning: "A best guess based on evidence. It can be wrong.", example: "Tomorrow will probably need about 5 battery packs.", mission: 3 },
  { term: "Artificial intelligence (AI)", meaning: "Computer systems that do tasks that usually need human thinking, such as recognising patterns. AI is a tool, not a person.", example: "A program that sorts photos of rocks.", mission: 4 },
  { term: "Machine learning", meaning: "A way for computers to find patterns from examples instead of only following hand-written rules.", example: "Training on labelled rocks.", mission: 4 },
  { term: "Training data", meaning: "Labelled examples a model learns from.", example: "Six rocks, each labelled Crystal or Pebble.", mission: 4 },
  { term: "Test data", meaning: "Examples kept apart from training, used to check a model.", example: "New rocks the model has never seen.", mission: 4 },
  { term: "Accuracy", meaning: "The share of test examples a model gets right.", example: "6 correct out of 8 = 75%.", mission: 4 },
  { term: "Bias", meaning: "When a model treats some cases unfairly, often because its training data left them out.", example: "A model that never saw small cards.", mission: 4 },
  { term: "Prompt", meaning: "A request or instruction given to an AI system.", example: "Write a two-sentence sign for lab visitors.", mission: 5 },
  { term: "Constraint", meaning: "A rule about what a response must include or avoid.", example: "Use exactly three sentences.", mission: 5 },
  { term: "Fact-check", meaning: "Compare a claim with a reliable source.", example: "Checking how many moons Earth has.", mission: 5 },
  { term: "Private information", meaning: "Details that can identify a person or open their accounts.", example: "Passwords, home address, photos.", mission: 5 },
  { term: "Sensor", meaning: "A part that measures something about the world.", example: "A soil moisture sensor.", mission: 6 },
  { term: "Requirement", meaning: "Something a design must do to be successful.", example: "It must stop when a person presses STOP.", mission: 6 },
  { term: "Prototype", meaning: "An early model used to test an idea.", example: "A cardboard robot arm.", mission: 6 },
];
