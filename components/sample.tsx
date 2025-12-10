"use client"

import { useCurrentAccount } from "@iota/dapp-kit"
import { useContract } from "@/hooks/useContract"
import { Button, Container, Flex, Heading, Text, Card, Badge, Grid } from "@radix-ui/themes"
import ClipLoader from "react-spinners/ClipLoader"

const SampleIntegration = () => {
  const currentAccount = useCurrentAccount()
  const { data, actions, state, objectId, isOwner, objectExists, hasValidData } = useContract()
  
  const isConnected = !!currentAccount

  if (!isConnected) {
    return (
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
        <Card style={{ maxWidth: "500px", width: "100%", padding: "2rem" }}>
          <Heading size="6" style={{ marginBottom: "1rem" }}>🏆 Scoreboard</Heading>
          <Text>Please connect your wallet to track scores on the blockchain.</Text>
        </Card>
      </div>
    )
  }

  return (
    <div style={{ minHeight: "100vh", padding: "2rem", background: "var(--gray-a2)" }}>
      <Container style={{ maxWidth: "800px", margin: "0 auto" }}>
        <Heading size="8" style={{ marginBottom: "0.5rem" }}>🏆 Scoreboard</Heading>
        <Text size="3" style={{ color: "var(--gray-a11)", marginBottom: "2rem", display: "block" }}>
          Track scores and games securely on the IOTA blockchain
        </Text>

        {!objectId ? (
          <Card style={{ padding: "2rem" }}>
            <Text size="4" style={{ marginBottom: "1rem", display: "block" }}>
              Create your scoreboard to get started
            </Text>
            <Button
              size="3"
              onClick={actions.createObject}
              disabled={state.isPending}
            >
              {state.isPending ? (
                <>
                  <ClipLoader size={16} style={{ marginRight: "8px" }} />
                  Creating...
                </>
              ) : (
                "Create Scoreboard"
              )}
            </Button>
            {state.error && (
              <div style={{ marginTop: "1rem", padding: "1rem", background: "var(--red-a3)", borderRadius: "8px" }}>
                <Text style={{ color: "var(--red-11)" }}>
                  Error: {(state.error as Error)?.message || String(state.error)}
                </Text>
              </div>
            )}
          </Card>
        ) : (
          <div>
            {state.isLoading && !data ? (
              <Card style={{ padding: "2rem", textAlign: "center" }}>
                <ClipLoader size={32} />
                <Text style={{ display: "block", marginTop: "1rem" }}>Loading scoreboard...</Text>
              </Card>
            ) : state.error ? (
              <Card style={{ padding: "2rem", background: "var(--red-a3)" }}>
                <Text style={{ color: "var(--red-11)", display: "block", marginBottom: "0.5rem" }}>
                  Error loading scoreboard
                </Text>
                <Button
                  size="2"
                  variant="soft"
                  onClick={actions.clearObject}
                  style={{ marginTop: "1rem" }}
                >
                  Clear & Create New
                </Button>
              </Card>
            ) : data ? (
              <div>
                <Grid columns="2" gap="3" style={{ marginBottom: "1.5rem" }}>
                  <Card style={{ padding: "3rem", textAlign: "center" }}>
                    <Text size="2" style={{ display: "block", marginBottom: "0.5rem", color: "var(--gray-a11)" }}>
                      Current Score
                    </Text>
                    <Heading size="9" style={{ fontSize: "4rem" }}>{data.score}</Heading>
                  </Card>
                  <Card style={{ padding: "2rem" }}>
                    <Text size="2" style={{ display: "block", marginBottom: "0.5rem", color: "var(--gray-a11)" }}>
                      Games Played
                    </Text>
                    <Heading size="9">{data.games_played}</Heading>
                  </Card>
                </Grid>

                {isOwner && (
                  <Card style={{ padding: "1.5rem", marginBottom: "1.5rem" }}>
                    <Text size="4" style={{ marginBottom: "1rem", display: "block", fontWeight: "500" }}>
                      Manage Score
                    </Text>
                    <Flex gap="2" wrap="wrap">
                      <Button
                        size="3"
                        color="green"
                        onClick={() => actions.addPoints(10)}
                        disabled={state.isLoading || state.isPending}
                      >
                        {state.isLoading || state.isPending ? (
                          <ClipLoader size={16} />
                        ) : (
                          "➕ Add 10 Points"
                        )}
                      </Button>
                      <Button
                        size="3"
                        variant="soft"
                        color="red"
                        onClick={() => actions.subtractPoints(10)}
                        disabled={state.isLoading || state.isPending || data.score < 10}
                      >
                        {state.isLoading || state.isPending ? (
                          <ClipLoader size={16} />
                        ) : (
                          "➖ Subtract 10 Points"
                        )}
                      </Button>
                      <Button
                        size="3"
                        variant="soft"
                        onClick={actions.recordGame}
                        disabled={state.isLoading || state.isPending}
                      >
                        {state.isLoading || state.isPending ? (
                          <ClipLoader size={16} />
                        ) : (
                          "🎮 Record Game"
                        )}
                      </Button>
                      <Button
                        size="3"
                        variant="soft"
                        color="red"
                        onClick={actions.resetScore}
                        disabled={state.isLoading || state.isPending}
                      >
                        {state.isLoading || state.isPending ? (
                          <ClipLoader size={16} />
                        ) : (
                          "🔄 Reset Score"
                        )}
                      </Button>
                    </Flex>
                  </Card>
                )}

                <Card style={{ padding: "1rem", marginBottom: "1rem" }}>
                  <Text size="1" style={{ color: "var(--gray-a11)", fontFamily: "monospace", wordBreak: "break-all" }}>
                    Scoreboard ID: {objectId}
                  </Text>
                  {isOwner && <Badge color="green" style={{ marginTop: "0.5rem" }}>Owner</Badge>}
                </Card>

                {state.hash && (
                  <Card style={{ padding: "1.5rem", marginBottom: "1rem", background: "var(--green-a3)" }}>
                    <Text size="2" style={{ display: "block", marginBottom: "0.5rem", fontWeight: "500" }}>
                      Transaction Hash
                    </Text>
                    <Text size="1" style={{ fontFamily: "monospace", wordBreak: "break-all" }}>{state.hash}</Text>
                    {state.isConfirmed && (
                      <Badge color="green" style={{ marginTop: "0.5rem" }}>
                        ✓ Transaction confirmed!
                      </Badge>
                    )}
                  </Card>
                )}

                {state.error && (
                  <Card style={{ padding: "1.5rem", background: "var(--red-a3)" }}>
                    <Text style={{ color: "var(--red-11)" }}>
                      Error: {(state.error as Error)?.message || String(state.error)}
                    </Text>
                  </Card>
                )}
              </div>
            ) : (
              <Card style={{ padding: "2rem" }}>
                <Text style={{ color: "var(--yellow-11)" }}>Scoreboard not found</Text>
                <Button
                  size="2"
                  variant="soft"
                  onClick={actions.clearObject}
                  style={{ marginTop: "1rem" }}
                >
                  Clear & Create New
                </Button>
              </Card>
            )}
          </div>
        )}
      </Container>
    </div>
  )
}

export default SampleIntegration
