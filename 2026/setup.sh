#!/bin/bash
echo "Advent of Code set up"
read -p "day -- " day

mkdir src/$day

DATA=$(curl -H "Cookie: session=53616c7465645f5f43067441742a69fb94bc752d4ef253b2ad9b81cfaf77ac2741c55cfd58eb64d0e006fcd821f60c24c0d41cd35fedcea8becce0f15047532d" "https://adventofcode.com/2025/day/$day/input" -o src/$day/data.txt)

echo "$DATA"
cp template/data.template src/$day/data.ts

sed -i -e "s/REPLACE/$day/g" src/$day/data.ts

rm src/$day/data.ts-e

cp template/index.template src/$day/index.ts
cp template/test.template src/$day/$day.test.ts

echo "Day set up"
