import { Workflow } from 'lucide-react'

const iconContrastClasses = {
  'django.svg': 'dark:brightness-0 dark:invert',
  'github.svg': 'dark:invert',
  'java.svg': 'dark:brightness-150',
  'mysql.svg': 'dark:brightness-200',
  'pandas.svg': 'dark:rounded-sm dark:bg-slate-200 dark:p-0.5',
  'vercel.svg': 'dark:invert',
}

export default function SkillIcon({ icon, className }) {
  if (!icon) {
    return <Workflow className={`${className} text-slate-500 dark:text-slate-400`} aria-hidden="true" />
  }

  return (
    <img
      src={`${import.meta.env.BASE_URL}skills/${icon}`}
      alt=""
      width={20}
      height={20}
      loading="lazy"
      decoding="async"
      className={`${className} object-contain ${iconContrastClasses[icon] ?? ''}`}
    />
  )
}
