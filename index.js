import { parseTOML } from 'toml-eslint-parser';

parseTOML('a = "' + 'x'.repeat(100_000) + '"\n');

// RangeError: Maximum call stack size exceeded
parseTOML('a = "' + 'x'.repeat(150_000) + '"\n');
