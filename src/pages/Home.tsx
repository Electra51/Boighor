import Banner from '../components/ui/Banner';
import PopularAutor from '../components/ui/PopularAutor';
import ResentlyAdded from './ResentlyAdded';

export default function Home() {
  return (
    <div className="px-4 pb-16 lg:px-8">
      <Banner />
      <div className="mt-20">
        <ResentlyAdded />
      </div>
      <div className="mt-20">
        <PopularAutor />
      </div>
    </div>
  );
}
