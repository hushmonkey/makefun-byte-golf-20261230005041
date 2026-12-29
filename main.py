#!/usr/bin/env node

// Read all input from stdin
const fs = require('fs');
const readline = require('readline');

// Create an array to hold all lines
const lines = [];

// Create a readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  terminal: false
});

// Listen for each line
rl.on('line', (line) => {
  lines.push(line);
});

// After all lines are read, process them
rl.on('close', () => {
  // Process each line to swap adjacent pairs
  const resultLines = lines.map(line => {
    // Split line into characters
    const chars = line.split('');
    // Swap adjacent pairs
    for (let i = 0; i < chars.length - 1; i += 2) {
      [chars[i], chars[i + 1]] = [chars[i + 1], chars[i]];
    }
    // Join back into a string and return
    return chars.join('');
  });

  // Output each line with a newline
  resultLines.forEach(line => {
    process.stdout.write(line + '\n');
  });
});