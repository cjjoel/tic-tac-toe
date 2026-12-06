const WINNING_LINES: [u16; 8] = [
    0b000_000_111,
    0b000_111_000,
    0b111_000_000,
    0b001_001_001,
    0b010_010_010,
    0b100_100_100,
    0b100_010_001,
    0b001_010_100,
];

const FULL: u16 = 0b111_111_111;

#[derive(Clone, Copy, PartialEq, Eq)]
enum Mark {
    X,
    O,
}

impl Mark {
    fn opponent(self) -> Mark {
        match self {
            Mark::X => Mark::O,
            Mark::O => Mark::X,
        }
    }
}

#[derive(Clone, Copy)]
struct Board {
    x: u16,
    o: u16,
}

impl Board {
    fn place(self, position: u32, mark: Mark) -> Board {
        let bit = 1 << position;
        match mark {
            Mark::X => Board { x: self.x | bit, ..self },
            Mark::O => Board { o: self.o | bit, ..self },
        }
    }

    fn is_empty_at(self, position: u32) -> bool {
        (self.x | self.o) & (1 << position) == 0
    }

    fn is_full(self) -> bool {
        self.x | self.o == FULL
    }

    fn winner(self) -> Option<Mark> {
        WINNING_LINES.iter().find_map(|&line| {
            if self.x & line == line {
                Some(Mark::X)
            } else if self.o & line == line {
                Some(Mark::O)
            } else {
                None
            }
        })
    }
}

struct ScoredMove {
    position: u32,
    score: i32,
}

fn best_move(board: Board, turn: Mark) -> Option<ScoredMove> {
    let mut best: Option<ScoredMove> = None;
    for position in 0..9 {
        if !board.is_empty_at(position) {
            continue;
        }
        let score = minimax(board.place(position, turn), turn.opponent());
        let better = match &best {
            None => true,
            Some(current) => match turn {
                Mark::O => score >= current.score,
                Mark::X => score <= current.score,
            },
        };
        if better {
            best = Some(ScoredMove { position, score });
        }
    }
    best
}

fn minimax(board: Board, turn: Mark) -> i32 {
    match board.winner() {
        Some(Mark::O) => 10,
        Some(Mark::X) => -10,
        None if board.is_full() => 0,
        None => best_move(board, turn).map_or(0, |best| best.score),
    }
}

#[unsafe(no_mangle)]
pub extern "C" fn choose_computer_move(x: u32, o: u32, computer: u32) -> i32 {
    let board = Board {
        x: (x as u16) & FULL,
        o: (o as u16) & FULL,
    };
    let computer = if computer == 0 { Mark::X } else { Mark::O };
    best_move(board, computer).map_or(-1, |best| best.position as i32)
}
