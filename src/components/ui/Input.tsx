export function Input({
    reference,
    placeholder,
}: {
    placeholder: string;
    reference?: any;
}) {
    return (
        <div>
            <input
                placeholder={placeholder}
                type={"text"}
                className="px-4 py-2 border-2 rounded border-gray-300 my-1"
                ref={reference}
            />
        </div>
    );
}
