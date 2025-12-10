"use client"

import { useState, useEffect } from "react"
import {
  useCurrentAccount,
  useIotaClient,
  useSignAndExecuteTransaction,
  useIotaClientQuery,
} from "@iota/dapp-kit"
import { Transaction } from "@iota/iota-sdk/transactions"
import { useNetworkVariable } from "@/lib/config"
import type { IotaObjectData } from "@iota/iota-sdk/client"

export const CONTRACT_MODULE = "contract"
export const CONTRACT_METHODS = {
  CREATE: "create",
  ADD_POINTS: "add_points",
  SUBTRACT_POINTS: "subtract_points",
  RECORD_GAME: "record_game",
  RESET_SCORE: "reset_score",
} as const

function getObjectFields(data: IotaObjectData): { score: number; games_played: number; owner: string } | null {
  if (data.content?.dataType !== "moveObject") return null
  const fields = data.content.fields as any
  if (!fields) return null
  
  const parseField = (field: any): number => {
    if (typeof field === "string") {
      const parsed = parseInt(field, 10)
      return isNaN(parsed) ? 0 : parsed
    }
    return typeof field === "number" ? field : 0
  }
  
  if (!fields.owner) return null
  return {
    score: parseField(fields.score),
    games_played: parseField(fields.games_played),
    owner: String(fields.owner)
  }
}

export interface ContractData {
  score: number
  games_played: number
  owner: string
}

export interface ContractState {
  isLoading: boolean
  isPending: boolean
  isConfirming: boolean
  isConfirmed: boolean
  hash: string | undefined
  error: Error | null
}

export interface ContractActions {
  createObject: () => Promise<void>
  addPoints: (points?: number) => Promise<void>
  subtractPoints: (points?: number) => Promise<void>
  recordGame: () => Promise<void>
  resetScore: () => Promise<void>
  clearObject: () => void
}

export const useContract = () => {
  const currentAccount = useCurrentAccount()
  const address = currentAccount?.address
  const packageId = useNetworkVariable("packageId")
  const iotaClient = useIotaClient()
  const { mutate: signAndExecute, isPending } = useSignAndExecuteTransaction()
  const [objectId, setObjectId] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [hash, setHash] = useState<string | undefined>()
  const [transactionError, setTransactionError] = useState<Error | null>(null)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hash = window.location.hash.slice(1)
      if (hash) setObjectId(hash)
    }
  }, [])

  const { data, isPending: isFetching, error: queryError, refetch } = useIotaClientQuery(
    "getObject",
    {
      id: objectId!,
      options: { showContent: true, showOwner: true },
    },
    {
      enabled: !!objectId,
    }
  )

  const fields = data?.data ? getObjectFields(data.data) : null
  const isOwner = fields?.owner.toLowerCase() === address?.toLowerCase()
  const objectExists = !!data?.data
  const hasValidData = !!fields

  const createObject = async () => {
    if (!packageId) return
    try {
      setIsLoading(true)
      setTransactionError(null)
      setHash(undefined)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.CREATE}`,
      })
      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            try {
              const { effects } = await iotaClient.waitForTransaction({
                digest,
                options: { showEffects: true },
              })
              const newObjectId = effects?.created?.[0]?.reference?.objectId
              if (newObjectId) {
                setObjectId(newObjectId)
                if (typeof window !== "undefined") {
                  window.location.hash = newObjectId
                }
                setIsLoading(false)
              } else {
                setIsLoading(false)
              }
            } catch (waitError) {
              console.error("Error waiting for transaction:", waitError)
              setIsLoading(false)
            }
          },
          onError: (err) => {
            setTransactionError(err instanceof Error ? err : new Error(String(err)))
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      setTransactionError(err instanceof Error ? err : new Error(String(err)))
      setIsLoading(false)
    }
  }

  const addPoints = async (points: number = 10) => {
    if (!objectId || !packageId) return
    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId), tx.pure.u64(points)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.ADD_POINTS}`,
      })
      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            setTransactionError(err instanceof Error ? err : new Error(String(err)))
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      setTransactionError(err instanceof Error ? err : new Error(String(err)))
      setIsLoading(false)
    }
  }

  const subtractPoints = async (points: number = 10) => {
    if (!objectId || !packageId) return
    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId), tx.pure.u64(points)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.SUBTRACT_POINTS}`,
      })
      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            setTransactionError(err instanceof Error ? err : new Error(String(err)))
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      setTransactionError(err instanceof Error ? err : new Error(String(err)))
      setIsLoading(false)
    }
  }

  const recordGame = async () => {
    if (!objectId || !packageId) return
    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.RECORD_GAME}`,
      })
      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            setTransactionError(err instanceof Error ? err : new Error(String(err)))
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      setTransactionError(err instanceof Error ? err : new Error(String(err)))
      setIsLoading(false)
    }
  }

  const resetScore = async () => {
    if (!objectId || !packageId) return
    try {
      setIsLoading(true)
      setTransactionError(null)
      const tx = new Transaction()
      tx.moveCall({
        arguments: [tx.object(objectId)],
        target: `${packageId}::${CONTRACT_MODULE}::${CONTRACT_METHODS.RESET_SCORE}`,
      })
      signAndExecute(
        { transaction: tx },
        {
          onSuccess: async ({ digest }) => {
            setHash(digest)
            await iotaClient.waitForTransaction({ digest })
            await refetch()
            setIsLoading(false)
          },
          onError: (err) => {
            setTransactionError(err instanceof Error ? err : new Error(String(err)))
            setIsLoading(false)
          },
        }
      )
    } catch (err) {
      setTransactionError(err instanceof Error ? err : new Error(String(err)))
      setIsLoading(false)
    }
  }

  const contractData: ContractData | null = fields
    ? {
        score: fields.score,
        games_played: fields.games_played,
        owner: fields.owner,
      }
    : null

  const clearObject = () => {
    setObjectId(null)
    setTransactionError(null)
    if (typeof window !== "undefined") {
      window.location.hash = ""
    }
  }

  const actions: ContractActions = {
    createObject,
    addPoints,
    subtractPoints,
    recordGame,
    resetScore,
    clearObject,
  }

  const contractState: ContractState = {
    isLoading: (isLoading && !objectId) || isPending || isFetching,
    isPending,
    isConfirming: false,
    isConfirmed: !!hash && !isLoading && !isPending,
    hash,
    error: queryError || transactionError,
  }

  return {
    data: contractData,
    actions,
    state: contractState,
    objectId,
    isOwner,
    objectExists,
    hasValidData,
  }
}
