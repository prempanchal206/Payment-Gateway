interface Props {
  status: string;
  message: string;
}

export default function StatusScreen({ status, message }: Props) {
  if (status === "idle") {
    return null;
  }

  return (
    <div className="mt-6 rounded-2xl border border-[#e7dfd4] bg-white p-5">
      <h3 className="text-xl font-semibold mb-3 capitalize">{status}</h3>

      <p className="text-neutral-600">{message}</p>
    </div>
  );
}
