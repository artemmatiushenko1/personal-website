/**
 * @param birthdayDate - birthday date string in YYYY-MM-DD format
 * @returns the age, or null if the date is missing or invalid
 */
export const getAge = (birthdayDateString) => {
  const today = new Date();
  const birthday = new Date(birthdayDateString);

  if (Number.isNaN(birthday.getTime())) {
    return null;
  }

  const todayYear = today.getFullYear();
  const birthdayYear = birthday.getFullYear();

  const todayMonth = today.getMonth();
  const birthdayMonth = birthday.getMonth();

  const todayDate = today.getDate();
  const birthdayDate = birthday.getDate();

  if (
    todayMonth < birthdayMonth ||
    (todayMonth === birthdayMonth && todayDate < birthdayDate)
  ) {
    return todayYear - birthdayYear - 1;
  } else {
    return todayYear - birthdayYear;
  }
};
