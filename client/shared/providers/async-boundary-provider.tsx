import { ReactNode } from "react"

type AsyncBoundaryProps<E = Error> = {
    isLoading:boolean
    error: E | null | undefined
    loadingFallback:ReactNode
    errorFallback:(error:E) => ReactNode
    children:ReactNode
}

export function AsyncBoundary<E = Error>(props:AsyncBoundaryProps<E>){
    const {isLoading, error, errorFallback, loadingFallback, children} = props
    if (isLoading) return loadingFallback

  if (error) return errorFallback(error)

  return <>{children}</>;
}