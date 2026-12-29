#!/usr/bin/env node
import * as fs from 'fs';

// Read the entire input from stdin
const input = fs.readFileSync(0, 'utf8');

// Split the input into lines, preserving line endings
const lines = input.split('\n');

// Process each line
const processedLines = lines.map(line => {
  // If the line is empty, return it as is
  if (line === '') {
    return line;
  }
  
  // Convert the line to an array of characters (code points)
  // We'll use Array.from to handle Unicode properly
  const chars = Array.from(line);
  
  // Swap adjacent characters
  for (let i = 0; i < chars.length - 1; i += 2) {
    // Swap chars[i] and chars[i+1]
    [chars[i], chars[i+1]] = [chars[i+1], chars[i]];
  }
  
  // Join the characters back into a string
  return chars.join('');
});

// Join the processed lines with newline characters
// If the original input ended with a newline, we need to add one at the end
const output = processedLines.join('\n') + (input.endsWith('\n') ? '\n' : '');

// Write the output to stdout
fs.writeFileSync(1, output);