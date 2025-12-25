use anchor_lang::prelude::*;

declare_id!("adk5hUNCDGAsaQguT5yPi3CkPoLDFGMBNBAzvuHQyoa");

#[program]
pub mod day1 {
    use super::*;

    pub fn initialize2(ctx: Context<Initialize>) -> Result<()> {
        msg!("Greetings from: {:?}", ctx.program_id);
        msg!("Hello, world!");
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize {}
