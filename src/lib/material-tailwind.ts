// Re-export only the Material Tailwind components used by this app.
// Importing from the package barrel pulls every component (and its Heroicons
// dependency) into the bundle, even when unused.
export { Avatar } from '@material-tailwind/react/components/Avatar';
export { Button } from '@material-tailwind/react/components/Button';
export { Carousel } from '@material-tailwind/react/components/Carousel';
export {
  Card,
  CardBody,
  CardFooter,
  CardHeader,
} from '@material-tailwind/react/components/Card';
export {
  Dialog,
  DialogBody,
  DialogFooter,
  DialogHeader,
} from '@material-tailwind/react/components/Dialog';
export { IconButton } from '@material-tailwind/react/components/IconButton';
export { Input } from '@material-tailwind/react/components/Input';
export { Navbar } from '@material-tailwind/react/components/Navbar';
export { Option, Select } from '@material-tailwind/react/components/Select';
export { Textarea } from '@material-tailwind/react/components/Textarea';
export { Typography } from '@material-tailwind/react/components/Typography';
