import { StyleSheet, TextInput, View } from "react-native"
import { theme } from "../../../../theme/theme";

interface InputProps {
  value?: string;
  onChange?: (text: string) => void;
}

function Input({ value, onChange }: Readonly<InputProps>) {
  return (
    <TextInput
      style={styles.input}
      onChangeText={onChange}
      value={value}
      placeholder="Buscar empleros, empresas..."
      keyboardType="default"
    />
  )
}

const styles = StyleSheet.create({
  //<search className="flex items-center rounded-lg p-1 bg-[#F1F4F9]">

  // outline-none border-none text-(--color-neutral)! placeholder:text-(--color-neutral)! text-xl
  input: {
    height: 40,
    margin: 12,
    borderRadius: theme.borderRadius.md,
    flex: 1,
    fontSize: 18,
  }
})

export { Input }