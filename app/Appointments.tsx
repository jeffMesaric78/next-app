export default function Appointments({
  practitioner,
}: {
  practitioner: Practitioner;
}) {
  return (
    <div>
      <h2>Appointments for {practitioner.name}</h2>
    </div>
  );
}
