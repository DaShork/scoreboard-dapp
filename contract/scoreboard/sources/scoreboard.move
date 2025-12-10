// Copyright (c) Mysten Labs, Inc.
// Modifications Copyright (c) 2024 IOTA Stiftung
// SPDX-License-Identifier: Apache-2.0

/// Scoreboard Contract
/// A shared object for managing scores.
/// Rules:
/// - anyone can create and share a scoreboard
/// - owner can add points
/// - owner can subtract points
/// - owner can reset score
module scoreboard::contract {
  /// A shared scoreboard object.
  public struct Scoreboard has key {
    id: UID,
    owner: address,
    score: u64,
    games_played: u64
  }

  /// Create and share a Scoreboard object.
  public fun create(ctx: &mut TxContext) {
    transfer::share_object(Scoreboard {
      id: object::new(ctx),
      owner: ctx.sender(),
      score: 0,
      games_played: 0
    })
  }

  /// Add points (only owner can add)
  public fun add_points(board: &mut Scoreboard, points: u64, ctx: &TxContext) {
    assert!(board.owner == ctx.sender(), 0);
    board.score = board.score + points;
  }

  /// Subtract points (only owner can subtract)
  public fun subtract_points(board: &mut Scoreboard, points: u64, ctx: &TxContext) {
    assert!(board.owner == ctx.sender(), 0);
    if (board.score >= points) {
      board.score = board.score - points;
    };
  }

  /// Record a game (only owner can record)
  public fun record_game(board: &mut Scoreboard, ctx: &TxContext) {
    assert!(board.owner == ctx.sender(), 0);
    board.games_played = board.games_played + 1;
  }

  /// Reset score (only owner can reset)
  public fun reset_score(board: &mut Scoreboard, ctx: &TxContext) {
    assert!(board.owner == ctx.sender(), 0);
    board.score = 0;
  }

  /// Get score
  public fun get_score(board: &Scoreboard): u64 {
    board.score
  }
}

