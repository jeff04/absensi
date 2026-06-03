type PageHeaderProps = {
  title: string;
  description?: string;
};

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <div className="mb-6 space-y-1">
      <h2 className="text-2xl font-semibold tracking-normal">{title}</h2>
      {description ? (
        <p className="max-w-2xl text-sm text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
