interface Props {
  selected: string;
  onChange: (category: string) => void;
}

const filters = ['All', 'Women', 'Men', 'Home & Living', 'Beauty', 'Electronics'];

export default function ProductFilter({ selected, onChange }: Props) {
  return (
    <div className="product-filters">
      {filters.map(filter => (
        <button
          key={filter}
          className={selected === filter ? 'filter active' : 'filter'}
          onClick={() => onChange(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
