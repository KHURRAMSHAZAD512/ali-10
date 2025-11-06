interface Props {
  title: string;
}

const SectionTitle = ({ title }: Props) => (
  <h2 className="text-3xl font-bold text-blue-600 mb-6">{title}</h2>
);

export default SectionTitle;
