function parseDateString(dateString) {
  const [format, date] = dateString.split(" ");

  const parts = date.split("-").map(Number);

  let day;
  let month;
  let year;

  if (format === "MDY") {
    month = parts[0];
    day = parts[1];
    year = parts[2];
  } else if (format === "DMY") {
    day = parts[0];
    month = parts[1];
    year = parts[2];
  }

  return { day, month, year };
}
console.log(parseDateString("MDY 10-21-1983"));
// Output: { day: 21, month: 10, year: 1983 }
console.log(parseDateString("DMY 21-10-1983"));
// Output: { day: 21, month: 10, year: 1983 }
console.log(parseDateString("MDY 03-15-2024"));
// Output: { day: 15, month: 3, year: 2024 }
console.log(parseDateString("DMY 15-03-2024"));
// Output: { day: 15, month: 3, year: 2024 }
