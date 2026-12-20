import { differenceInCalendarDays, parseISO, startOfDay } from 'date-fns';

const getDaysLeft = (expiryDate) => {
  const today = startOfDay(new Date())
  const expiry = startOfDay(parseISO(expiryDate))
  return differenceInCalendarDays(expiry, today)
}

const getStatus = (expiryDate) => {
    const daysLeft = getDaysLeft(expiryDate)

    if (daysLeft < 0)
        return "Expired"

    else if (daysLeft == 1 || daysLeft == 0)
        return "Expiring Soon"

    else if (daysLeft < 5 && daysLeft > 1)
        return "Use Soon"

    else if (daysLeft >= 5 )
        return "Safe"
}

function toKilogram(value, unit) {
  const num = Number(value) || 0
  if (unit === 'g' || unit === 'mL') return num / 1000
  if (unit === 'kg' || unit === 'L') return num
  return num * 0.25
}

export const compressImage = (file) =>
  new Promise((resolve) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      const img = new Image()
      img.onload = () => {
        const canvas = document.createElement('canvas')
        const maxWidth = 150
        const scale = maxWidth / img.width
        canvas.width = maxWidth
        canvas.height = img.height * scale

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.7))
      };
      img.src = e.target.result
    };
    
    reader.readAsDataURL(file)
});


export { getDaysLeft, getStatus, toKilogram }