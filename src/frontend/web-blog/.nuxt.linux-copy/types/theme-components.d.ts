import type { DefineComponent } from 'vue'
import type { ThemeComponentContracts } from "#theme-contracts"

declare module '#build/theme-engine.contracts.mjs' {
  export const themeEngineContracts: {
    entry: string
    importId: string
  }

  export type GeneratedThemeComponentName = 'RootLayout' | 'ThemeAccessory' | 'StatusFooter' | 'PostCard'
  export type GeneratedThemeComponentContracts = ThemeComponentContracts
  export type ThemeComponentDiscriminatedProps = {
    [K in keyof ThemeComponentContracts]: { name: K } & ThemeComponentContracts[K]
  }[keyof ThemeComponentContracts]
}

type ThemeComponentDiscriminatedProps = import('#build/theme-engine.contracts.mjs').ThemeComponentDiscriminatedProps
declare const ThemeComponent: DefineComponent<ThemeComponentDiscriminatedProps>

declare module 'vue' {
  export interface GlobalComponents {
    ThemeComponent: typeof ThemeComponent
  }
}

export {}
