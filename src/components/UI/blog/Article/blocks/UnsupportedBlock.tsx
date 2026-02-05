export default function UnsupportedBlock({ type }: { type: string }) {
    return (
      <div style={{ opacity: 0.5 }}>
        ⚠ Unsupported block: {type}
      </div>
    );
  }
  