use anchor_lang::prelude::*;

declare_id!("DeqBZPSHqLrDvTCbExW4EzuCjXrJUiDoobPudcN53UUN");

#[error_code]
pub enum CalculatorError {
    #[msg("Division by zero is not allowed")]
    DivisionByZero,

    #[msg("Result overflow occurred")]
    Overflow,

    #[msg("Invalid order for subtraction")]
    InvalidOrderForSubtraction,

    #[msg("Invalid order for log10")]
    InvalidOrderForLog,
}

#[program]
pub mod calculator {
    use super::*;

    pub fn initialize(_ctx: Context<Initialize>, a: u64, b: u64, msg: String) -> Result<()> {
        msg!("You said {:?}", msg);
        msg!("You sent {} and {}", a, b);
        Ok(())
    }

    pub fn add(_ctx: Context<Initialize>, a: u64, b: u64) -> Result<()> {
        msg!("You sent {} and {}", a, b);
        let result = a.checked_add(b).ok_or(CalculatorError::Overflow)?;
        emit!(CalculationResult {
            operation: "add".to_string(),
            operand_a: a,
            operand_b: b,
            result,
        });
        Ok(())
    }

    pub fn sub(_ctx: Context<Initialize>, a: u64, b: u64) -> Result<()> {
        msg!("You sent {} and {}", a, b);
        if a < b {
            return Err(CalculatorError::InvalidOrderForSubtraction.into());
        }
        let result = a - b;
        emit!(CalculationResult {
            operation: "sub".to_string(),
            operand_a: a,
            operand_b: b,
            result,
        });
        Ok(())
    }

    pub fn mul(_ctx: Context<Initialize>, a: u64, b: u64) -> Result<()> {
        msg!("You sent {} and {}", a, b);
        let result = a.checked_mul(b).ok_or(CalculatorError::Overflow)?;
        emit!(CalculationResult {
            operation: "mul".to_string(),
            operand_a: a,
            operand_b: b,
            result,
        });
        Ok(())
    }

    pub fn div(_ctx: Context<Initialize>, a: u64, b: u64) -> Result<()> {
        msg!("You sent {} and {}", a, b);
        if b == 0 {
            return Err(CalculatorError::DivisionByZero.into());
        }
        let result = a / b;
        emit!(CalculationResult {
            operation: "div".to_string(),
            operand_a: a,
            operand_b: b,
            result,
        });
        Ok(())
    }

    pub fn sqrt(_ctx: Context<Initialize>, a: u64) -> Result<()> {
        msg!("You sent {}", a);
        let mut result = 0;
        if a != 0 {
            result = (a as f64).sqrt() as u64;
        }
        emit!(CalculationResult {
            operation: "sqrt".to_string(),
            operand_a: a,
            operand_b: 0,
            result,
        });
        Ok(())
    }

    pub fn log10(_ctx: Context<Initialize>, a: u64) -> Result<()> {
        msg!("You sent {}", a);
        if a == 0 {
            return Err(CalculatorError::InvalidOrderForLog.into());
        }
        let result = (a as f64).log10() as u64;
        emit!(CalculationResult {
            operation: "log10".to_string(),
            operand_a: a,
            operand_b: 0,
            result,
        });
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}

#[event]
pub struct CalculationResult {
    pub operation: String,
    pub operand_a: u64,
    pub operand_b: u64,
    pub result: u64,
}
